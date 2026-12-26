import { Youtube, Send, Mail, Phone, MapPin, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="bg-[#1C1714] border-t border-[#322923] text-[#EFE7DA] py-12 sm:py-16 px-5 sm:px-8 lg:px-12"
      role="contentinfo"
    >
      <div className="max-w-[68rem] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <h3 className="text-xl font-semibold text-[#FAF7F2] mb-3">
              Служение освобождения: «Кровь Христа»
            </h3>
            <p className="text-[#BDB3A7] leading-relaxed text-xs mb-4">
              Освобождение и восстановление через любовь Иисуса Христа.
            </p>
            <div className="flex gap-2.5">
              <a
                href="https://www.youtube.com/@BloodandWaterRU"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#9E7B47]/30 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4 text-[#FAF7F2]" />
              </a>
              <a
                href="https://t.me/lifespeakingteam"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#9E7B47]/30 transition-colors"
                aria-label="Telegram"
              >
                <Send className="w-4 h-4 text-[#FAF7F2]" />
              </a>
            </div>
          </div>

          <nav aria-label="Навигация в футере">
            <h4 className="text-sm font-semibold text-[#FAF7F2] uppercase tracking-wider mb-3">
              Навигация
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-[#BDB3A7] hover:text-[#FAF7F2] transition-colors text-xs">
                  Главная
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="text-[#BDB3A7] hover:text-[#FAF7F2] transition-colors text-xs">
                  Как проходит встреча
                </a>
              </li>
              <li>
                <a href="/materials/testimonies" className="text-[#BDB3A7] hover:text-[#FAF7F2] transition-colors text-xs">
                  Свидетельства
                </a>
              </li>
              <li>
                <a href="/materials/guides" className="text-[#BDB3A7] hover:text-[#FAF7F2] transition-colors text-xs">
                  Материалы и молитвы
                </a>
              </li>
              <li>
                <a href="/contacts" className="text-[#BDB3A7] hover:text-[#FAF7F2] transition-colors text-xs">
                  Контакты
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h4 className="text-sm font-semibold text-[#FAF7F2] uppercase tracking-wider mb-3">
              Контакты
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C9A66B] mt-0.5 shrink-0" />
                <a href="tel:+79944178986" className="text-[#BDB3A7] hover:text-[#FAF7F2] transition-colors">
                  +7 994 417 89 86
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C9A66B] mt-0.5 shrink-0" />
                <a href="mailto:jesusthehealer@yandex.ru" className="text-[#BDB3A7] hover:text-[#FAF7F2] transition-colors">
                  jesusthehealer@yandex.ru
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C9A66B] mt-0.5 shrink-0" />
                <span className="text-[#BDB3A7]">Санкт-Петербург и онлайн</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#FAF7F2] uppercase tracking-wider mb-3">
              Документы
            </h4>
            <a
              href="/documents"
              className="text-[#BDB3A7] hover:text-[#FAF7F2] transition-colors text-xs flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5 text-[#C9A66B]" />
              Реквизиты и договор оферты
            </a>
          </div>
        </div>

        <div className="border-t border-[#322923] pt-7">
          <div className="text-center text-[#9D9286]">
            <p className="font-editorial italic text-base text-[#D5C9B8] mb-1.5">
              «И познаете истину, и истина сделает вас свободными» — Иоанна 8:32
            </p>
            <p className="text-xs">
              © 2026 Освобождение во Христе. Все права защищены.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
