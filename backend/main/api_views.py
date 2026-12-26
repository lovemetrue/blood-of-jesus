import json
import logging
import threading
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.cache import cache_page
from django.core.mail import send_mail
from django.conf import settings
from django.core.cache import cache
from django.db import connection

logger = logging.getLogger(__name__)


@require_http_methods(['GET'])
def health_check(request):
    """Лёгкая проверка доступности Django и PostgreSQL для CI/CD и мониторинга."""
    try:
        with connection.cursor() as cursor:
            cursor.execute('SELECT 1')
        return JsonResponse({'status': 'ok'})
    except Exception:
        logger.exception('Health check failed')
        return JsonResponse({'status': 'error'}, status=503)


def _send_contact_notifications(contact):
    """Отправляет уведомления о новой заявке: админу и автоответ отправителю.

    Возвращает список (получатель, ошибка|None) по каждому письму. Ошибки НЕ
    глушатся: раньше здесь стояли fail_silently=True и `except Exception: pass`,
    из-за чего неверный пароль, закрытый порт или незаданный EMAIL_BACKEND
    выглядели ровно как успешная отправка — ни в ответе API, ни в логах не
    оставалось следа. Диагностировать «письма не приходят» было нечем.
    """
    admin_email = (
        getattr(settings, 'CONTACT_NOTIFY_EMAIL', '') or
        getattr(settings, 'ADMIN_EMAIL', '') or
        getattr(settings, 'CONTACT_REPLY_ADDRESS', 'jesusthehealer@yandex.ru')
    )
    from_email = settings.DEFAULT_FROM_EMAIL
    if not admin_email:
        logger.error(
            'Уведомление о заявке #%s не отправлено: не задан адрес получателя '
            '(CONTACT_NOTIFY_EMAIL / ADMIN_EMAIL).', contact.pk
        )
        return [(None, 'не задан адрес получателя')]

    if settings.EMAIL_BACKEND.endswith('console.EmailBackend'):
        logger.warning(
            'EMAIL_BACKEND=%s — письма только печатаются в лог и никуда не уходят. '
            'Для реальной отправки задайте в .env: '
            'EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend',
            settings.EMAIL_BACKEND,
        )

    messages = [
        (
            admin_email,
            f'[bloodofjesus.ru] Новая заявка от {contact.name}',
            (
                f'Поступила новая заявка с сайта.\n\n'
                f'Имя: {contact.name}\n'
                f'Email: {contact.email}\n'
                f'Телефон: {contact.phone or "—"}\n\n'
                f'Сообщение:\n{contact.message}\n\n'
                f'Ответьте на это письмо или зайдите в админку: {getattr(settings, "SITE_URL", "")}/admin/'
            ),
        ),
        (
            contact.email,
            'Служение: «Кровь Христа» — благодарим за обращение',
            (
                f'Здравствуйте, {contact.name}!\n\n'
                'Мы очень рады помогать телу Христа и благодарим вас за доверие — до скорой встречи!\n\n'
                'С уважением,\nСлужение: «Кровь Христа»'
            ),
        ),
    ]

    results = []
    for recipient, subject, body in messages:
        try:
            sent = send_mail(subject, body, from_email, [recipient], fail_silently=False)
            if sent:
                logger.info('Письмо о заявке #%s отправлено на %s', contact.pk, recipient)
                results.append((recipient, None))
            else:
                # Бэкенд отчитался «0 писем» без исключения — тоже провал.
                logger.error('Письмо о заявке #%s на %s не отправлено (бэкенд вернул 0)', contact.pk, recipient)
                results.append((recipient, 'бэкенд вернул 0 отправленных писем'))
        except Exception as e:
            logger.exception(
                'Ошибка отправки письма о заявке #%s на %s через %s:%s (backend=%s): %s',
                contact.pk, recipient, settings.EMAIL_HOST, settings.EMAIL_PORT,
                settings.EMAIL_BACKEND, e,
            )
            results.append((recipient, f'{type(e).__name__}: {e}'))
    return results


@csrf_exempt
@require_http_methods(["POST"])
def contact_submit(request):
    """API: Обработка формы обратной связи (JSON)"""
    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({'success': False, 'error': 'Invalid JSON'}, status=400)

    from .forms import ContactForm
    form = ContactForm(data)

    if not form.is_valid():
        return JsonResponse({'success': False, 'errors': form.errors}, status=400)

    try:
        contact = form.save()
    except Exception as e:
        logger.exception('Contact form save failed: %s', e)
        return JsonResponse({
            'success': False,
            'error': 'Не удалось сохранить сообщение. Попробуйте позже или напишите на jesusthehealer@yandex.ru',
        }, status=500)

    # Отправка писем в фоне — ответ пользователю не ждёт SMTP (избегаем зависания на сервере)
    contact_pk = contact.pk

    def send_notifications_async():
        from .models import ContactMessage
        try:
            contact_obj = ContactMessage.objects.get(pk=contact_pk)
            results = _send_contact_notifications(contact_obj)
            failed = [r for r in results if r[1]]
            if failed:
                logger.error(
                    'Заявка #%s сохранена, но письма не доставлены: %s. '
                    'Заявку видно в админке: %s/admin/main/contactmessage/',
                    contact_pk, failed, getattr(settings, 'SITE_URL', ''),
                )
        except Exception as e:
            logger.exception('Contact notifications failed: %s', e)
        finally:
            # Поток живёт дольше запроса и держит своё соединение с БД —
            # без этого коннекты копятся до лимита postgres.
            connection.close()

    thread = threading.Thread(target=send_notifications_async, daemon=True)
    thread.start()

    # Заявка сохранена в БД — для посетителя это и есть «отправлено», письмо
    # лишь дублирует её служению. Провал доставки видно в логах контейнера
    # (docker logs bloodofjesus-backend) и через manage.py send_test_contact_email.
    return JsonResponse({'success': True, 'message': 'Спасибо! Ваше сообщение отправлено.'})


def materials_list(request):
    """API: Список материалов (кэшируется на 1 час, автоматически инвалидируется при изменении)"""
    from .models import Material
    from .cache_utils import get_or_set_cache
    
    def fetch_materials():
        """Функция для получения материалов из БД"""
        return list(Material.objects.filter(is_active=True).values(
            'id', 'title', 'description', 'material_type', 'icon_name', 'file'
        ))
    
    # Получаем из кэша или БД (кэш на 1 час)
    materials = get_or_set_cache('materials_list_active', fetch_materials, timeout=3600)
    
    return JsonResponse({'materials': materials})


@csrf_exempt
@require_http_methods(["POST"])
def yokassa_webhook(request):
    """
    Webhook для обработки уведомлений от ЮKassa
    
    URL: /api/yokassa_webhook
    События: payment.succeeded, payment.canceled
    """
    try:
        data = json.loads(request.body)
        logger.info('Received YooKassa webhook: %s', json.dumps(data, ensure_ascii=False))
    except json.JSONDecodeError:
        logger.error('Invalid JSON in YooKassa webhook')
        return JsonResponse({'status': 'error', 'message': 'Invalid JSON'}, status=400)
    
    try:
        event = data.get('event')
        payment_object = data.get('object', {})
        
        if not event or not payment_object:
            logger.warning('Missing event or object in webhook data')
            return JsonResponse({'status': 'error', 'message': 'Missing required fields'}, status=400)
        
        payment_id = payment_object.get('id')
        if not payment_id:
            logger.warning('Missing payment_id in webhook object')
            return JsonResponse({'status': 'error', 'message': 'Missing payment_id'}, status=400)
        
        from .models import Donation
        
        # Получаем donation_id из metadata
        metadata = payment_object.get('metadata', {})
        donation_id = metadata.get('donation_id')
        
        # Пытаемся найти пожертвование по payment_id или donation_id
        donation = None
        if donation_id:
            try:
                donation = Donation.objects.get(id=donation_id)
            except Donation.DoesNotExist:
                logger.warning('Donation not found by donation_id=%s', donation_id)
        
        if not donation:
            try:
                donation = Donation.objects.get(payment_id=payment_id)
            except Donation.DoesNotExist:
                logger.warning('Donation not found by payment_id=%s', payment_id)
                # Возвращаем 200 OK, чтобы ЮKassa не повторял запрос
                return JsonResponse({'status': 'ok', 'message': 'Donation not found'})
        
        # Обработка различных событий
        if event == 'payment.succeeded':
            if donation.status != 'completed':
                donation.status = 'completed'
                donation.save()
                logger.info('Donation ID=%s marked as completed', donation.id)
                
                # Отправка email уведомления
                if donation.email:
                    try:
                        send_mail(
                            subject='Спасибо за ваше пожертвование!',
                            message=(
                                f'Здравствуйте!\n\n'
                                f'Благодарим вас за пожертвование в размере {donation.amount} руб.\n\n'
                                f'Ваше пожертвование поможет нам распространять Евангелие свободы и исцеления.\n\n'
                                f'С уважением,\nСлужение: «Кровь Христа»'
                            ),
                            from_email=settings.DEFAULT_FROM_EMAIL,
                            recipient_list=[donation.email],
                            fail_silently=True,
                        )
                        logger.info('Thank you email sent to %s', donation.email)
                    except Exception as e:
                        logger.exception('Failed to send thank you email: %s', e)
            else:
                logger.info('Donation ID=%s already completed, skipping', donation.id)
                
        elif event == 'payment.canceled':
            if donation.status != 'canceled':
                donation.status = 'canceled'
                donation.save()
                logger.info('Donation ID=%s marked as canceled', donation.id)
                
        elif event == 'payment.waiting_for_capture':
            # Для двухстадийной оплаты (если потребуется в будущем)
            logger.info('Payment ID=%s waiting for capture', payment_id)
            
        else:
            logger.info('Unhandled webhook event: %s for payment_id=%s', event, payment_id)
        
        # Всегда возвращаем 200 OK для подтверждения получения webhook
        return JsonResponse({'status': 'ok'})
        
    except Exception as e:
        logger.exception('Error processing YooKassa webhook: %s', e)
        # Возвращаем 200 OK, чтобы ЮKassa не повторял запрос при временных ошибках
        # Логируем ошибку для последующего анализа
        return JsonResponse({'status': 'error', 'message': str(e)})


@csrf_exempt
@require_http_methods(["POST"])
def create_donation(request):
    """API: Создание пожертвования (JSON)"""
    import uuid
    
    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        logger.error('Invalid JSON in create_donation request')
        return JsonResponse({'success': False, 'error': 'Неверный формат данных'}, status=400)

    from .forms import DonationForm
    form = DonationForm(data)

    if not form.is_valid():
        logger.warning('Donation form validation failed: %s', form.errors)
        return JsonResponse({'success': False, 'errors': form.errors}, status=400)

    try:
        from .views import create_yookassa_payment
        from .models import Donation

        amount = form.cleaned_data['amount']
        email = form.cleaned_data.get('email', '')
        payment_method = form.cleaned_data.get('payment_method', 'card')
        
        # Валидация суммы
        if amount < 1:
            return JsonResponse({
                'success': False,
                'error': 'Минимальная сумма пожертвования составляет 1 рубль'
            }, status=400)
        
        if amount > 1000000:  # Максимальная сумма 1 млн рублей
            return JsonResponse({
                'success': False,
                'error': 'Максимальная сумма пожертвования составляет 1 000 000 рублей'
            }, status=400)

        # Создание записи о пожертвовании
        donation = Donation.objects.create(
            amount=amount,
            email=email or None,
            status='pending'
        )
        
        logger.info('Created donation ID=%s, amount=%s, payment_method=%s', donation.id, amount, payment_method)
        
        # Генерация idempotency key для предотвращения дублирования
        idempotency_key = str(uuid.uuid4())
        
        # Создание платежа в ЮKassa
        payment_created = False
        fallback_used = False
        payment = None
        
        try:
            payment = create_yookassa_payment(
                amount=amount,
                donation_id=donation.id,
                description='Пожертвование на Служение: «Кровь Христа»',
                email=email,
                payment_method=payment_method
            )
            payment_created = True
        except Exception as sbp_error:
            # Если СБП недоступен, пробуем оплату картой как fallback
            error_str = str(sbp_error).lower()
            if payment_method == 'sbp' and ('payment method is not available' in error_str or 'invalid_request' in error_str):
                logger.warning('SBP payment failed, trying card payment as fallback. Error: %s', sbp_error)
                try:
                    payment = create_yookassa_payment(
                        amount=amount,
                        donation_id=donation.id,
                        description='Пожертвование на Служение: «Кровь Христа»',
                        email=email,
                        payment_method='card'
                    )
                    payment_created = True
                    fallback_used = True
                    payment_method = 'card'  # Обновляем для ответа
                    logger.info('Fallback to card payment successful for donation ID=%s', donation.id)
                except Exception as fallback_error:
                    logger.error('Fallback to card payment also failed: %s', fallback_error)
                    raise sbp_error  # Возвращаем исходную ошибку СБП
            else:
                raise  # Если это не ошибка СБП, пробрасываем дальше
        
        if payment_created and payment:
            # Сохранение ID платежа
            donation.payment_id = payment.id
            donation.save()
            
            # Получение URL для редиректа на страницу оплаты
            confirmation_url = None
            
            if hasattr(payment, 'confirmation') and payment.confirmation:
                confirmation_url = getattr(payment.confirmation, 'confirmation_url', None)
            
            # Для всех способов оплаты (включая СБП) используем redirect URL
            # QR-код для СБП будет отображаться на странице ЮKassa
            if not confirmation_url:
                logger.error('No confirmation_url in payment response: %s', payment)
                return JsonResponse({
                    'success': False,
                    'error': 'Не удалось получить ссылку для оплаты. Попробуйте позже.'
                }, status=500)
            
            logger.info('Payment created successfully: payment_id=%s, donation_id=%s, method=%s, fallback_used=%s', 
                       payment.id, donation.id, payment_method, fallback_used)
            
            response_data = {
                'success': True,
                'redirect_url': confirmation_url,
                'payment_id': payment.id,
                'payment_method': payment_method
            }
            
            # Если использован fallback, добавляем предупреждение
            if fallback_used:
                response_data['warning'] = 'СБП временно недоступен, используется оплата банковской картой.'
            
            return JsonResponse(response_data)
            
    except Exception as e:
            logger.exception('Failed to create YooKassa payment for donation ID=%s: %s', donation.id, e)
            # Обновляем статус пожертвования на ошибку
            donation.status = 'failed'
            donation.save()
            
            # Возвращаем понятное сообщение об ошибке
            error_message = 'Не удалось создать платеж. Попробуйте позже или свяжитесь с нами.'
            error_str = str(e).lower()
            error_repr = repr(e)
            
            # Детальная обработка ошибок ЮKassa
            if 'payment method is not available' in error_str or 'invalid_request' in error_str:
                if payment_method == 'sbp':
                    error_message = (
                        'Оплата через СБП временно недоступна. '
                        'Возможно, СБП не активирован в вашем аккаунте ЮKassa. '
                        'Пожалуйста, используйте оплату банковской картой или обратитесь в поддержку ЮKassa для активации СБП.'
                    )
                    logger.warning('SBP payment method not available. Error details: %s', error_repr)
                else:
                    error_message = 'Выбранный способ оплаты недоступен. Попробуйте другой способ оплаты.'
            elif 'insufficient' in error_str or 'balance' in error_str:
                error_message = 'Недостаточно средств на счете. Проверьте баланс и попробуйте снова.'
            elif 'invalid' in error_str:
                error_message = 'Неверные данные платежа. Проверьте введенные данные.'
            elif 'timeout' in error_str or 'timed out' in error_str:
                error_message = 'Превышено время ожидания ответа от платежной системы. Попробуйте позже.'
            
            logger.error('Payment creation error details: %s', error_repr)
            
            return JsonResponse({
                'success': False,
                'error': error_message
            }, status=500)
            
    except Exception as e:
        logger.exception('Unexpected error in create_donation: %s', e)
        return JsonResponse({
            'success': False,
            'error': 'Произошла ошибка при обработке запроса. Попробуйте позже.'
        }, status=500)
