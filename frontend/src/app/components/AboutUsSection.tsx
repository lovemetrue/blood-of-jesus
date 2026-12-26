import { motion } from "motion/react";
import { fadeSlideUp, viewportOnce } from "@/app/motionVariants";

export function AboutUsSection() {
  return (
    <motion.section
      id="about"
      className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[#F3ECE1]/70 border-y border-[#E5DDD0]"
      aria-labelledby="about-heading"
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
              О команде
            </span>
            <span className="h-px w-8 bg-[#9E7B47]" />
          </div>
          <h2 id="about-heading" className="text-3xl sm:text-4xl font-semibold text-[#1F1B18]">
            О нас и наших ценностях
          </h2>
        </div>

        <div className="bg-[#FFFDF9] rounded-2xl shadow-[0_18px_48px_-24px_rgba(62,38,24,0.16)] p-6 sm:p-9 lg:p-11 border border-[#E5DDD0] space-y-6 text-[#4A423B] leading-relaxed text-sm sm:text-base">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#8A6938]">
            Дмитрий и Александра Пановы · Санкт-Петербург и онлайн
          </p>
          <p className="text-[#2C2621] text-base sm:text-[17px] leading-relaxed">
            Мы с супругой являемся последователями Христа и лидерами служения освобождения.
            На протяжении нескольких лет мы искали Божье видение для себя и тела Христа в освобождении, исцелении и практике нашей власти во Христе.
            Очень радостно видеть, как Господь сверхъестественно освобождает и исцеляет людей, когда мы желаем быть проводниками Его любви.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-5 space-y-3">
              <h3 className="text-xl font-semibold text-[#1F1B18]">Мы верим, что Слово Божье:</h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-[#4A423B]">
                <li>Есть сам Иисус Христос</li>
                <li>Написано для каждого человека лично, и Дух Святой говорит через Писание к сердцу</li>
                <li>Является живым фундаментом, который мы читаем, слушаем и применяем в жизни</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-5 space-y-3">
              <h3 className="text-xl font-semibold text-[#1F1B18]">Основания служения (Мк. 16:15–18):</h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-[#4A423B]">
                <li>Главная заповедь — любить Бога всем сердцем и любить ближнего без осуждения</li>
                <li>Смело делиться Благой Вестью и молиться за исцеление и духовную свободу людей</li>
                <li>Созидать веру, единство и здоровые отношения с Богом в духе милости и истины</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
