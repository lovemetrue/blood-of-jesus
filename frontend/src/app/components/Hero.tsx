import { Heart, Shield, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import heroCrest from "@/assets/panov-crest-hero.webp";
import { staggerContainer, staggerItem } from "@/app/motionVariants";
import { MagneticButton } from "@/app/components/EditorialMotion";

export function Hero() {
  const scrollToHowItWorks = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  const openTestimonies = () => {
    window.history.pushState({}, "", "/materials/testimonies");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <section
      id="home"
      className="pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 bg-transparent"
    >
      <div className="max-w-[68rem] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="hero-leave hero-leave-text order-2 lg:order-1 lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-gold-text">
                Санкт-Петербург и онлайн · Бесплатно
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-foreground leading-[1.08] tracking-[-0.015em]">
              Служение, которое делает вас ближе к Богу
            </h1>

            <p className="text-base sm:text-[17px] text-body leading-relaxed max-w-xl">
              Христианское служение освобождения, молитвенной поддержки и библейского душепопечения.
              Помогаем пройти через страх, внутренние кризисы, обиды и духовное давление —
              бережно, без осуждения и запугивания.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <MagneticButton
                type="button"
                onClick={scrollToHowItWorks}
                className="btn-sheen w-full sm:w-auto px-7 py-3.5 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary-hover shadow-[0_12px_28px_-12px_rgba(124,29,46,0.55)]"
              >
                Узнать, как это проходит
              </MagneticButton>
              <MagneticButton
                type="button"
                onClick={openTestimonies}
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-medium rounded-full border border-border-strong bg-card/85 text-foreground hover:border-brand hover:text-brand hover:shadow-[0_12px_26px_-18px_rgba(62,38,24,0.3)] transition-all duration-200"
              >
                Читать свидетельства
              </MagneticButton>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="hero-leave w-full max-w-[350px] sm:max-w-[420px] select-none">
              <img
                src={heroCrest}
                alt="Герб служения «Кровь Христа» с крестом Иисуса"
                width={768}
                height={725}
                fetchpriority="high"
                decoding="async"
                className="w-full h-auto object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            </figure>
          </div>
        </div>

        {/* 3 опоры служения — чистая редакционная полоса */}
        <motion.div
          className="mt-16 sm:mt-20 pt-10 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="inView"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div variants={staggerItem} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-accent border border-gold-border flex items-center justify-center shrink-0 mt-0.5">
              <Heart className="w-4 h-4 text-brand" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">Любовь и принятие</h3>
              <p className="text-sm text-body-soft leading-relaxed">
                Божья любовь исцеляет, утешает и бережно восстанавливает душу.
              </p>
            </div>
          </motion.div>

          <motion.div variants={staggerItem} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-accent border border-gold-border flex items-center justify-center shrink-0 mt-0.5">
              <Shield className="w-4 h-4 text-brand" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">Защита и опора</h3>
              <p className="text-sm text-body-soft leading-relaxed">
                Библейский фундамент, здоровые границы и мир во всех сферах жизни.
              </p>
            </div>
          </motion.div>

          <motion.div variants={staggerItem} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-accent border border-gold-border flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4 text-brand" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-1">Свобода во Христе</h3>
              <p className="text-sm text-body-soft leading-relaxed">
                Внутренняя тишина, ясность и способность жить в полноте призвания.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
