import { Send, Mail, User, MessageSquare, Phone, Lock, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { fadeSlideUp, viewportOnce } from "@/app/motionVariants";
import { MagneticButton } from "@/app/components/EditorialMotion";

const API_CONTACT_URL = "/api/contact/";

type Channel = "Telegram" | "WhatsApp" | "Телефон";

const QUICK_PROMPTS = [
  "Хочу узнать, как проходит встреча",
  "Нужна молитвенная поддержка",
  "Хочу записаться на встречу (СПб / онлайн)",
];

export function ContactForm() {
  const [channel, setChannel] = useState<Channel>("Telegram");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("idle");
    setSubmitError("");
    setIsSubmitting(true);
    try {
      const formattedPhone = formData.contact.trim()
        ? `${channel}: ${formData.contact.trim()}`.slice(0, 50)
        : "";
      const res = await fetch(API_CONTACT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formattedPhone,
          message: formData.message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data.errors
          ? Object.values(data.errors).flat().join(" ")
          : data.error || "Не удалось отправить сообщение.";
        setSubmitError(msg);
        setSubmitStatus("error");
        return;
      }
      setSubmitStatus("success");
      setFormData({ name: "", email: "", contact: "", message: "" });
    } catch {
      setSubmitError(
        "Ошибка сети. Попробуйте позже, напишите в Telegram или на jesusthehealer@yandex.ru"
      );
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[#F3ECE1]/60 border-t border-[#E5DDD0]"
      aria-labelledby="contact-heading"
      initial={fadeSlideUp.initial}
      whileInView={fadeSlideUp.inView}
      viewport={viewportOnce}
      transition={fadeSlideUp.transition}
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#9E7B47]" />
            <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6938]">
              Обратная связь
            </span>
            <span className="h-px w-8 bg-[#9E7B47]" />
          </div>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-semibold text-[#1F1B18]">
            Напишите нам — мы рядом
          </h2>
          <p className="text-sm sm:text-base text-[#575049] max-w-xl mx-auto">
            Выберите удобный способ: напишите напрямую в Telegram или оставьте короткую заявку ниже.
            Ответим лично в течение 24 часов.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-8">
          <a
            href="https://t.me/lifespeakingteam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1714] px-6 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#322A25] transition-colors shadow-sm"
          >
            <Send className="w-4 h-4 text-[#E5C17B]" />
            <span>Написать в Telegram</span>
          </a>
          <a
            href="tel:+79944178986"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CFC3B1] bg-[#FFFDF9] px-6 py-3 text-sm font-medium text-[#1F1B18] hover:border-[#7C1D2E] hover:text-[#7C1D2E] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#7C1D2E]" />
            <span>+7 994 417 89 86</span>
          </a>
        </div>

        <div className="bg-[#FFFDF9] rounded-2xl shadow-[0_20px_50px_-24px_rgba(62,38,24,0.16)] p-6 sm:p-8 lg:p-10 border border-[#E5DDD0]">
          <form onSubmit={handleSubmit} className="space-y-5" aria-label="Форма обратной связи">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-[#3E3731] mb-2">
                  Как к вам обращаться <span className="text-[#7C1D2E]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-[#9B9085]" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DDD3C3] rounded-xl focus:border-[#7C1D2E] focus:outline-none bg-[#FAF7F2] text-[#1F1B18] placeholder-[#9B9085]"
                    placeholder="Ваше имя"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-[#3E3731] mb-2">
                  Email (для ответа) <span className="text-[#7C1D2E]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-[#9B9085]" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DDD3C3] rounded-xl focus:border-[#7C1D2E] focus:outline-none bg-[#FAF7F2] text-[#1F1B18] placeholder-[#9B9085]"
                    placeholder="name@example.com"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label htmlFor="phone" className="block text-xs sm:text-sm font-medium text-[#3E3731]">
                  Мессенджер или телефон <span className="text-[#8A7F75]">(необязательно)</span>
                </label>
                <div className="inline-flex gap-1.5">
                  {(["Telegram", "WhatsApp", "Телефон"] as Channel[]).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setChannel(ch)}
                      className={`px-2.5 py-0.5 rounded-full text-xs border transition-colors ${
                        channel === ch
                          ? "border-[#7C1D2E] bg-[#7C1D2E] text-[#FFFDF9]"
                          : "border-[#DDD3C3] text-[#575049] hover:border-[#9E7B47]"
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-4 w-4 text-[#9B9085]" />
                </div>
                <input
                  type="text"
                  id="phone"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DDD3C3] rounded-xl focus:border-[#7C1D2E] focus:outline-none bg-[#FAF7F2] text-[#1F1B18] placeholder-[#9B9085]"
                  placeholder={channel === "Telegram" ? "@username или +7..." : "+7 (XXX) XXX-XX-XX"}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-[#3E3731] mb-2">
                О чём хотите написать? <span className="text-[#7C1D2E]">*</span>
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        message: prev.message ? prev.message : prompt,
                      }))
                    }
                    className="rounded-full border border-[#DDD3C3] bg-[#FAF7F2] px-3 py-1 text-xs text-[#4A423B] hover:border-[#7C1D2E] hover:text-[#7C1D2E] transition-colors"
                  >
                    + {prompt}
                  </button>
                ))}
              </div>
              <div className="relative">
                <div className="absolute top-3 left-0 pl-3 pointer-events-none">
                  <MessageSquare className="h-4 w-4 text-[#9B9085]" />
                </div>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DDD3C3] rounded-xl focus:border-[#7C1D2E] focus:outline-none resize-none bg-[#FAF7F2] text-[#1F1B18] placeholder-[#9B9085]"
                  placeholder="Можно коротко, своими словами — без лишних подробностей..."
                />
              </div>
            </div>

            {submitStatus === "success" && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-700/25 bg-emerald-50 p-3.5 text-sm text-emerald-950">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-700" />
                <div>
                  <p className="font-medium">Заявка отправлена!</p>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Дмитрий или Александра свяжутся с вами лично в течение 24 часов.
                  </p>
                </div>
              </div>
            )}

            {submitStatus === "error" && submitError && (
              <p className="text-[#9E1C2E] text-sm">{submitError}</p>
            )}

            <MagneticButton
              type="submit"
              disabled={isSubmitting}
              className="btn-sheen w-full flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium bg-[#7C1D2E] text-[#FFFDF9] rounded-full hover:bg-[#641524] shadow-[0_12px_28px_-12px_rgba(124,29,46,0.5)] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              {isSubmitting ? "Отправка..." : "Отправить заявку"}
            </MagneticButton>

            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#6B6259]">
              <Lock className="w-3.5 h-3.5 text-[#9E7B47] shrink-0" />
              <span>Строго конфиденциально · Бесплатно · Ответим лично в течение 24 часов</span>
            </p>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
