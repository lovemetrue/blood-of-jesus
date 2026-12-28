import { RevealWords } from "@/app/components/EditorialMotion";

export function AboutUsSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 bg-secondary/70 border-y border-border"
      aria-labelledby="about-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="reveal text-center mb-10 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-xs font-medium tracking-[0.14em] uppercase text-gold-text">
              О команде
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 id="about-heading" className="text-3xl sm:text-4xl font-semibold text-foreground">
            О нас и наших ценностях
          </h2>
        </div>

        <div className="reveal bg-card rounded-2xl shadow-[0_18px_48px_-24px_rgba(62,38,24,0.16)] p-6 sm:p-9 lg:p-11 border border-border space-y-6 text-body leading-relaxed text-sm sm:text-base">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-gold-text">
            Дмитрий и Александра Пановы · Санкт-Петербург и онлайн
          </p>
          <RevealWords
            className="text-body-strongest text-base sm:text-[17px] leading-relaxed"
            text="Мы с супругой являемся последователями Христа и лидерами служения освобождения. На протяжении нескольких лет мы искали Божье видение для себя и тела Христа в освобождении, исцелении и практике нашей власти во Христе. Очень радостно видеть, как Господь сверхъестественно освобождает и исцеляет людей, когда мы желаем быть проводниками Его любви."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="rounded-xl border border-border bg-background p-5 space-y-3">
              <h3 className="text-xl font-semibold text-foreground">Мы верим, что Слово Божье:</h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-body">
                <li>Есть сам Иисус Христос</li>
                <li>Написано для каждого человека лично, и Дух Святой говорит через Писание к сердцу</li>
                <li>Является живым фундаментом, который мы читаем, слушаем и применяем в жизни</li>
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-background p-5 space-y-3">
              <h3 className="text-xl font-semibold text-foreground">Основания служения (Мк. 16:15–18):</h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-body">
                <li>Главная заповедь — любить Бога всем сердцем и любить ближнего без осуждения</li>
                <li>Смело делиться Благой Вестью и молиться за исцеление и духовную свободу людей</li>
                <li>Созидать веру, единство и здоровые отношения с Богом в духе милости и истины</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
