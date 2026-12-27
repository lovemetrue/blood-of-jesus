import { useState } from "react";
import { BookOpen, Download, FileText } from "lucide-react";
import { motion } from "motion/react";
import { ArticlePageLayout } from "./ArticlePageLayout";
import { handleSpotlightMove } from "./EditorialMotion";
import { staggerContainer, staggerItem } from "../motionVariants";
import { GUIDES, PRAYER_CATEGORIES, PRAYERS } from "../data/materials";

function navigateTo(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function MaterialsPrayersPage({ onBack }: { onBack: () => void }) {
  const [activeCategory, setActiveCategory] = useState<string>("Все");

  const filtered =
    activeCategory === "Все"
      ? PRAYERS
      : PRAYERS.filter((item) => item.category === activeCategory);

  return (
    <ArticlePageLayout title="Молитвы и провозглашения" onBack={onBack}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DDD0] pb-4">
        <p className="m-0 text-sm text-[#575049]">
          Библейские молитвы, провозглашения и тексты для личной молитвы ({PRAYERS.length} материалов).
        </p>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C1D2E] px-3.5 py-1.5 text-xs font-medium text-[#FFFDF9]">
            <FileText className="h-3.5 w-3.5" aria-hidden />
            Молитвы ({PRAYERS.length})
          </span>
          <button
            type="button"
            onClick={() => navigateTo("/materials/guides")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C3] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-medium text-[#4A423B] transition-colors hover:border-[#7C1D2E] hover:text-[#7C1D2E]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden />
            Руководства ({GUIDES.length})
          </button>
        </div>
      </div>

      {/* Фильтр по темам молитв */}
      <div className="mb-6 flex flex-wrap gap-2">
        {PRAYER_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-[#1F1B18] text-[#FFFDF9]"
                  : "border border-[#DDD3C3] bg-[#FAF7F2] text-[#4A423B] hover:border-[#7C1D2E] hover:text-[#7C1D2E]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeCategory}
        className="grid gap-5 md:grid-cols-2"
        variants={staggerContainer}
        initial="initial"
        animate="inView"
      >
        {filtered.map((prayer) => (
          <motion.section
            key={prayer.id}
            variants={staggerItem}
            onMouseMove={handleSpotlightMove}
            className="spotlight-card flex flex-col rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-5 sm:p-6"
          >
            <div className="mb-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A6938]">
              <span className="rounded-full bg-[#F4ECDC] border border-[#E5D5B7] px-2.5 py-0.5">
                {prayer.category}
              </span>
              {prayer.author && (
                <span className="text-[#6B6259] normal-case tracking-normal">{prayer.author}</span>
              )}
            </div>
            <h2 className="mt-0 mb-2.5 text-xl sm:text-2xl font-semibold text-[#1F1B18] leading-snug">
              {prayer.title}
            </h2>
            <p className="mb-5 flex-1 text-sm leading-relaxed text-[#4A423B]">{prayer.description}</p>
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E5DDD0]/80">
              <span className="text-xs text-[#8A7F75]">DOCX · {prayer.sizeKb} КБ</span>
              <a
                href={prayer.url}
                download={prayer.fileName}
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#7C1D2E] px-4 py-2 text-xs sm:text-sm font-medium !text-[#FFFDF9] hover:bg-[#641524]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden />
                Скачать
              </a>
            </div>
          </motion.section>
        ))}
      </motion.div>
    </ArticlePageLayout>
  );
}
