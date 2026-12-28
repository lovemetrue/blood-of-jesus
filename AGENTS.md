# AGENTS.md — bloodofjesus.ru

Инструкции для AI-агентов, работающих с репозиторием `lovemetrue/blood-of-jesus` (сайт христианского служения освобождения «Кровь Христа», https://bloodofjesus.ru). Язык контента и комментариев — русский.

## Стек и архитектура

- **Frontend:** React 18 + Vite 6 + Tailwind CSS v4 (`@tailwindcss/vite`) + Motion (`motion/react`) + Lucide icons. Дизайн: **Warm Editorial Light** (`#FAF7F2` пергамент, `#FFFDF9` карточки, `#1F1B18` текст, `#7C1D2E` бургунди, `#9E7B47` античное золото; шрифты `Cormorant Garamond` + `Inter`).
- **Backend:** Django (Python 3.12, Gunicorn) + PostgreSQL 17 + Valkey (Redis-совместимый кеш через `django_redis` с `IGNORE_EXCEPTIONS: True`).
- **Продакшен:** VPS (`31.76.84.241`, `/www/blood-of-jesus`), `docker-compose.prod.yml`. Хостовой Nginx терминирует TLS и проксирует `/api/`, `/admin/`, `/static/`, `/media/` → `127.0.0.1:8000` (backend), всё остальное → `127.0.0.1:8080` (frontend).

## Карта репозитория

| Путь | Назначение |
|---|---|
| `frontend/` | **Боевой фронтенд** — править ТОЛЬКО здесь (`src/`, `public/`, `index.html`, `Dockerfile`, `nginx.conf`). |
| `/src/`, `/index.html`, `/package.json` | Устаревший дубликат в корне — **не трогать** и не ориентироваться на него. |
| `backend/main/` | Единственное Django-приложение (`models.py`, `forms.py`, `api_views.py`, `api_urls.py`, `checks.py`, `signals.py`, `tests.py`). |
| `.github/workflows/workflow.yml` | CI/CD пайплайн: path-filtered тесты, параллельная сборка в Docker Hub с раздельным GHA-кешем, zero-downtime деплой. |
| `docker-compose.prod.yml` | Продакшен-стек (`db`, `valkey`, `backend`, `frontend`, опциональный `trivy-scan` под профилем `scan`). |
| `deploy/` | Конфиг хостового Nginx и заметки по деплою. |

## Критические инварианты и ловушки

1. **Два дерева фронтенда:** любые UI-правки вносятся строго в `frontend/`. Не коммить `frontend/dist/` (в CI собирается начисто внутри `frontend/Dockerfile`).
2. **Ручной SPA-роутер (без `react-router`):** навигация живёт в `frontend/src/app/App.tsx`, `routes.ts` и `seo.ts`. `Header.tsx` использует `history.pushState` + `new PopStateEvent('popstate')` — слушатель `popstate` обязателен. При добавлении страницы обновляй `routes.ts`, `App.tsx` и `seo.ts`, а для раздела «Учение» — ещё `data/teaching.ts` (блоки, листание и пункты меню). Прокруткой при переходах управляет только `scrollOnArrival` в `App.tsx` (верх, раздел из хеша или прежняя позиция из `scrollPositions.ts`); восстановление браузером выключено. Не добавляй `setTimeout` + `scrollIntoView`: старая страница ещё уходит, раздела в DOM нет.
3. **Палитра и legacy-страницы:** фон первого кадра `#FAF7F2` задаётся синхронно в `frontend/index.html` и `frontend/src/styles/theme.css`. Все внутренние статьи (`ArticlePageLayout`) и `DocumentsPage` опираются на класс `.editorial-surface` в `theme.css` для корректного тёмного текста на светлом фоне — не удаляй его. Тёмная тема — класс `.dark` на `<html>`: палитра в `theme.css`, фон первого кадра и чтение `localStorage.theme` продублированы в `index.html`. Цвета в компонентах бери из токенов (`bg-card`, `text-body`, `text-brand`), а не hex-классами, иначе они не переключатся.
4. **Модалки и анимации:**
   - Внутри `ArticlePageLayout` (`backdrop-blur` / `transform`) `position: fixed` обрезается контейнером — модалки рендери через `createPortal(..., document.body)` (см. `MaterialsTestimonyPage.tsx`).
   - Контент первого экрана (`Hero.tsx`) рендерится сразу, без `initial={{ opacity: 0 }}` и без `whileInView`. Для длинных сеток (свидетельства) используй `animate="inView"`.
   - Блоки главной ниже первого экрана появляются от скролла чистым CSS: класс `.reveal` (очередь в ряду — `style={revealOrder(i)}`), слова — `RevealWords`, стили в `theme.css`. Работает только внутри `<main>`. Не вешай на тот же блок `whileInView` и не меняй `overflow-x-clip` обёртки в `App.tsx` на `overflow-x-hidden`: `animation-timeline: view()` перестанет работать.
5. **Приватность свидетельств:** источник свидетельств — `frontend/src/app/data/testimonies.ts`. **Никогда** не публикуй личные номера телефонов, адреса и личные `@`-хэндлы авторов свидетельств. Для карточек без фото используется фамильный герб с крестом (`panov-crest-emblem.webp`).
6. **Почта и IPv6 (`network_mode: host`):** провайдер VPS блокирует IPv4 к SMTP Яндекса, поэтому у `backend` стоит `network_mode: host` — не меняй на `bridge`. Переменные `EMAIL_*` хранятся в `.env` на VPS вручную (CI обновляет только `POSTGRES_*`, `SECRET_KEY`, `YOOKASSA_*`). Ошибки SMTP в `api_views.py` намеренно логируются без глушения (`fail_silently=False`).
7. **Соседние сервисы на VPS:** на этой же VM запущен отдельный проект (`ft.bloodofjesus.ru` / SparkyFitness в `/opt/sparkyfitness`). **Никогда** не запускай `docker system prune -a`, `docker volume prune` или глобальные перезапуски без прицела на `blood-of-jesus`.
8. **Не тяни тяжёлые зависимости в критический бандл:** в `frontend/package.json` есть неиспользуемые legacy-зависимости (MUI, recharts, three и т.д.), которые вырезаются tree-shaking. Не добавляй прямые импорты `three` / `@react-three/fiber` в `App.tsx`.

## Команды

```bash
# Фронтенд (из frontend/)
npm ci
npm run dev                  # локальный dev-сервер :5173
npm run build                # проверка production-сборки (обязательно перед коммитом)

# Бэкенд (из backend/)
python manage.py check --deploy
python manage.py test --noinput --parallel
python manage.py migrate

# Полный локальный стек (из корня)
docker compose up -d --build
docker compose exec backend python manage.py send_test_contact_email user@example.com
```

## CI/CD и деплой

Пуш в `main` запускает `.github/workflows/workflow.yml`:
1. **`changes`** (`dorny/paths-filter`) определяет, что изменилось: `backend`, `frontend`, `deps`. Правки только документации (`*.md`) завершаются за ~10 секунд без сборки и рестарта прода.
2. **`test-backend`** и **`test-frontend`** запускаются параллельно и только для затронутых частей.
3. **`build-backend`** и **`build-frontend`** собираются параллельно в Docker Hub с раздельными BuildKit-кешами (`scope=backend` и `scope=frontend`).
4. **`deploy`** (с `concurrency: deploy-prod`, `cancel-in-progress: false`) обновляет `.env` по анкоренным ключам (`^KEY=`, `chmod 600`), делает `docker compose pull` и `up -d --remove-orphans` **только для изменившихся сервисов** без остановки `db` и `valkey`, прогоняет `migrate`/`collectstatic` только при обновлении `backend` и проверяет `https://bloodofjesus.ru/` + `https://bloodofjesus.ru/api/health/`.
5. Для ручного полного редеплоя доступен запуск `workflow_dispatch` в GitHub Actions.

## Ограничения (Do Not)

- Не коммить `.env`, ключи, пароли, дампы БД и `frontend/dist/`.
- Не делать `docker compose down` в деплой-скриптах (убивает PostgreSQL и Valkey, создаёт лишний даунтайм).
- Не возвращать `fail_silently=True`, молчаливое глушение исключений и `|| true` на health-check.
- Перед пушем в `main` обязательно проверять `cd frontend && npm run build` (и при правках бэкенда — `manage.py check --deploy` / `test`).
