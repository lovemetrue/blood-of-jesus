import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Lock,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  EDITORIAL_EASE,
  fadeSlideUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/app/motionVariants";
import { handleSpotlightMove } from "@/app/components/EditorialMotion";
import { crestIcon, testimonies } from "../data/testimonies";

const NEEDS = [
  "Тревога, страх и внутреннее давление",
  "Глубокие обиды, боль и непрощение",
  "Зависимости и навязчивые привычки",
  "Семейные и душевные кризисы",
  "Последствия оккультизма и суеверий",
  "Поиск живых отношений с Богом",
];

const STEPS = [
  {
    num: "01",
    title: "Вы пишете нам",
    text: "В Telegram или через короткую форму внизу страницы. Не нужно сразу рассказывать всё подробно — достаточно пары слов о том, что вас беспокоит.",
  },
  {
    num: "02",
    title: "Знакомство и вопросы",
    text: "Мы связываемся с вами, отвечаем на все вопросы и выбираем удобное время для встречи: лично в Санкт-Петербурге или онлайн по видеосвязи.",
  },
  {
    num: "03",
    title: "Бережная беседа и молитва",
    text: "Общаемся на основании Библии и молимся вместе. Без криков, запугивания и давления — вы в любой момент можете сделать паузу или задать вопрос.",
  },
  {
    num: "04",
    title: "Поддержка после встречи",
    text: "Делимся молитвами и материалами для самостоятельного укрепления. По желанию можно присоединиться к нашей домашней группе.",
  },
];

const PRINCIPLES = [
  { icon: HeartHandshake, label: "Полностью бесплатно" },
  { icon: Lock, label: "Строго конфиденциально" },
  { icon: ShieldCheck, label: "Без осуждения и давления" },
  { icon: Stethoscope, label: "Не заменяет врачей и терапию" },
];

const FAQ_ITEMS = [
  {
    q: "Это платно? Есть ли какие-то скрытые взносы?",
    a: "Нет. Молитвенная поддержка, душепопечение и служение освобождения полностью бесплатны. Мы не продаём услуги и не навязываем пожертвования.",
  },
  {
    q: "Нужно ли быть членом вашей церкви или давно верить?",
    a: "Нет. Мы открыты для каждого человека — независимо от того, посещаете ли вы церковь или только делаете первые шаги к Богу.",
  },
  {
    q: "Будут ли меня осуждать, пугать или заставлять что-то делать?",
    a: "Никогда. Наша цель — не запугать и не «выискивать негатив», а помочь вам прийти к Божьему миру, прощению и свободе. Вы всегда контролируете процесс и можете остановиться в любой момент.",
  },
  {
    q: "Как проходит встреча — нужно ехать в Санкт-Петербург?",
    a: "Мы проводим встречи как лично в Санкт-Петербурге, так и онлайн по видеосвязи для людей из любого города и страны.",
  },
  {
    q: "Останется ли наш разговор между нами?",
    a: "Да. Всё, чем вы делитесь во время переписки или встречи, остаётся строго конфиденциальным и никогда не передаётся третьим лицам.",
  },
];

const FEATURED_IDS = ["natalya-polikarpova", "nikolai-ivanov-year", "olga-madmon-israel"];

export function HowItWorksSection() {
  return (
    <motion.section
      id="how-it-works"
      className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[#F3ECE1]/70 border-y border-[#E5DDD0]"
      aria-labelledby="how-heading"
      initial={fadeSlideUp.initial}
      whileInView={fadeSlideUp.inView}
      viewport={viewportOnce}
      transition={fadeSlideUp.transition}
    >
      <div className="max-w-[68rem] mx-auto space-y-12">
        <div className="max-w-2xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#9E7B47]" />
            <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6938]">
              Как всё устроено
            </span>
          </div>
          <h2 id="how-heading" className="text-3xl sm:text-4xl font-semibold text-[#1F1B18] leading-tight">
            С чем к нам приходят и как проходит встреча
          </h2>
          <p className="text-sm sm:text-base text-[#575049] leading-relaxed">
            Мы понимаем, как непросто сделать первый шаг, когда внутри тревога или усталость.
            Поэтому у нас всё прозрачно, уважительно и без спешки.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {NEEDS.map((need) => (
            <span
              key={need}
              className="rounded-full border border-[#DDD3C3] bg-[#FFFDF9] px-4 py-1.5 text-xs sm:text-sm text-[#3E3731]"
            >
              {need}
            </span>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          variants={staggerContainer}
          initial="initial"
          whileInView="inView"
          viewport={viewportOnce}
        >
          {STEPS.map((step) => (
            <motion.div
              key={step.num}
              variants={staggerItem}
              onMouseMove={handleSpotlightMove}
              className="spotlight-card rounded-2xl border border-[#E5DDD0] bg-[#FFFDF9] p-6 sm:p-7 shadow-[0_12px_32px_-20px_rgba(62,38,24,0.14)] space-y-3"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-editorial text-3xl font-semibold text-[#9E7B47] leading-none">
                  {step.num}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1B18]">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm text-[#575049] leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {PRINCIPLES.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.label}
                className="flex items-center gap-2.5 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-3 text-xs sm:text-sm text-[#3E3731]"
              >
                <Icon className="w-4 h-4 text-[#7C1D2E] shrink-0" />
                <span>{p.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

export function TestimoniesPreviewSection() {
  const featured = FEATURED_IDS.map((id) => testimonies.find((t) => t.id === id)).filter(
    (t): t is NonNullable<typeof t> => Boolean(t)
  );

  const openAllTestimonies = () => {
    window.history.pushState({}, "", "/materials/testimonies");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <motion.section
      id="testimonies-preview"
      className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-transparent"
      aria-labelledby="testimonies-preview-heading"
      initial={fadeSlideUp.initial}
      whileInView={fadeSlideUp.inView}
      viewport={viewportOnce}
      transition={fadeSlideUp.transition}
    >
      <div className="max-w-[68rem] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#9E7B47]" />
              <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6938]">
                Живые истории
              </span>
            </div>
            <h2
              id="testimonies-preview-heading"
              className="text-3xl sm:text-4xl font-semibold text-[#1F1B18]"
            >
              Свидетельства людей
            </h2>
          </div>
          <button
            type="button"
            onClick={openAllTestimonies}
            className="group inline-flex items-center gap-1.5 self-start sm:self-auto text-sm font-medium text-[#7C1D2E] hover:text-[#1F1B18] transition-colors"
          >
            <span>Читать все {testimonies.length} свидетельств</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="inView"
          viewport={viewportOnce}
        >
          {featured.map((t) => (
            <motion.article
              key={t.id}
              variants={staggerItem}
              onMouseMove={handleSpotlightMove}
              className="spotlight-card flex flex-col rounded-2xl border border-[#E5DDD0] bg-[#FFFDF9] p-6 shadow-[0_14px_36px_-22px_rgba(62,38,24,0.16)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={t.photoUrl}
                  alt={t.author}
                  className={
                    t.photoUrl === crestIcon
                      ? "h-11 w-11 shrink-0 object-contain mix-blend-multiply"
                      : "h-11 w-11 shrink-0 rounded-full object-cover border border-[#E5DDD0]"
                  }
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1F1B18] truncate">{t.author}</p>
                  <p className="text-xs text-[#8A7F75] truncate">Свидетельство</p>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-[#1F1B18] leading-snug mb-2.5">
                {t.title}
              </h3>
              <p className="text-sm text-[#575049] leading-relaxed flex-1 mb-5">{t.preview}</p>
              <button
                type="button"
                onClick={openAllTestimonies}
                className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#7C1D2E] hover:text-[#1F1B18] transition-colors"
              >
                <span>Читать полностью</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <motion.section
      id="faq"
      className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-transparent"
      aria-labelledby="faq-heading"
      initial={fadeSlideUp.initial}
      whileInView={fadeSlideUp.inView}
      viewport={viewportOnce}
      transition={fadeSlideUp.transition}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#9E7B47]" />
            <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6938]">
              Ответы на вопросы
            </span>
            <span className="h-px w-8 bg-[#9E7B47]" />
          </div>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-semibold text-[#1F1B18]">
            Частые вопросы
          </h2>
        </div>

        <div className="divide-y divide-[#E5DDD0] rounded-2xl border border-[#E5DDD0] bg-[#FFFDF9] overflow-hidden shadow-[0_14px_36px_-22px_rgba(62,38,24,0.14)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm sm:text-base font-medium text-[#1F1B18] hover:bg-[#FAF7F2] transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#9E7B47] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm text-[#575049] leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
