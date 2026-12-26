import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ArticlePageLayout } from "./ArticlePageLayout";
import { handleSpotlightMove } from "./EditorialMotion";
import { staggerContainer, staggerItem } from "../motionVariants";
import { crestIcon, testimonies } from "../data/testimonies";

export function MaterialsTestimonyPage({ onBack }: { onBack: () => void }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  const activeTestimony = activeIndex !== null ? testimonies[activeIndex] : null;

  const showPrev = () =>
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + testimonies.length) % testimonies.length));
  const showNext = () =>
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % testimonies.length));

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex !== null) {
      bodyScrollRef.current?.scrollTo({ top: 0 });
    }
  }, [activeIndex]);

  const modal = (
    <AnimatePresence>
      {activeTestimony && activeIndex !== null && (
        <motion.div
          key="testimony-backdrop"
          data-lenis-prevent
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#1C1714]/65 p-4 backdrop-blur-xs overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="testimony-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setActiveIndex(null)}
        >
          <motion.div
            key="testimony-modal-shell"
            id="testimony-modal-panel"
            className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#FFFDF9] shadow-[0_30px_80px_-20px_rgba(28,23,20,0.45)]"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E5DDD0] bg-[#FAF7F2] px-6 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={activeTestimony.photoUrl}
                  alt={activeTestimony.author}
                  className={
                    activeTestimony.photoUrl === crestIcon
                      ? "h-12 w-12 shrink-0 object-contain mix-blend-multiply"
                      : "h-12 w-12 shrink-0 rounded-full object-cover border border-[#E5DDD0]"
                  }
                />
                <div className="min-w-0">
                  <h3 id="testimony-modal-title" className="m-0 text-xl sm:text-2xl font-semibold text-[#1F1B18] leading-snug">
                    {activeTestimony.title}
                  </h3>
                  <p className="m-0 text-xs sm:text-sm text-[#6B6259]">{activeTestimony.author}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Закрыть"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DDD3C3] bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#4A423B] transition-colors hover:border-[#7C1D2E] hover:text-[#7C1D2E]"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">Закрыть</span>
              </button>
            </div>

            <div ref={bodyScrollRef} className="flex-1 space-y-4 overflow-y-auto px-6 py-6 text-[#3E3731] leading-relaxed">
              {activeTestimony.paragraphs.map((paragraph, index) => (
                <p key={`${activeTestimony.id}-${index}`}>{paragraph}</p>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#E5DDD0] bg-[#F3ECE1]/80 px-4 py-3 sm:px-6">
              <button
                type="button"
                onClick={showPrev}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C3] bg-[#FFFDF9] px-3.5 py-1.5 text-xs sm:text-sm text-[#3E3731] transition-colors hover:border-[#7C1D2E] hover:text-[#7C1D2E]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Предыдущее</span>
              </button>
              <span className="text-xs font-medium text-[#6B6259]">
                {activeIndex + 1} / {testimonies.length}
              </span>
              <button
                type="button"
                onClick={showNext}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C3] bg-[#FFFDF9] px-3.5 py-1.5 text-xs sm:text-sm text-[#3E3731] transition-colors hover:border-[#7C1D2E] hover:text-[#7C1D2E]"
              >
                <span>Следующее</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <ArticlePageLayout title="Свидетельства" onBack={onBack}>
      <motion.div
        className="grid gap-5 md:grid-cols-2"
        variants={staggerContainer}
        initial="initial"
        animate="inView"
      >
        {testimonies.map((testimony, idx) => (
          <motion.article
            key={testimony.id}
            variants={staggerItem}
            onMouseMove={handleSpotlightMove}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="spotlight-card flex flex-col rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-5"
          >
            <div className="mb-3.5 flex items-center gap-3">
              <img
                src={testimony.photoUrl}
                alt={testimony.author}
                className={
                  testimony.photoUrl === crestIcon
                    ? "h-12 w-12 shrink-0 object-contain mix-blend-multiply"
                    : "h-12 w-12 shrink-0 rounded-full object-cover border border-[#E5DDD0]"
                }
                loading="lazy"
              />
              <div className="min-w-0">
                <h2 className="m-0 text-xl font-semibold text-[#1F1B18] leading-snug">
                  {testimony.title}
                </h2>
                <p className="m-0 text-xs text-[#6B6259]">{testimony.author}</p>
              </div>
            </div>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-[#4A423B]">{testimony.preview}</p>
            <div>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="inline-flex items-center rounded-full border border-[#7C1D2E]/35 bg-[#7C1D2E]/10 px-4 py-1.5 text-xs font-medium text-[#7C1D2E] transition-colors hover:bg-[#7C1D2E] hover:!text-[#FFFDF9]"
              >
                Читать полностью
              </button>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {typeof document !== "undefined" && createPortal(modal, document.body)}
    </ArticlePageLayout>
  );
}
