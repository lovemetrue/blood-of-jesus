import { BookOpen, Download, FileText } from "lucide-react";
import { motion } from "motion/react";
import { ArticlePageLayout } from "./ArticlePageLayout";
import { handleSpotlightMove } from "./EditorialMotion";
import { staggerContainer, staggerItem } from "../motionVariants";
import { GUIDES, PRAYERS } from "../data/materials";

function navigateTo(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function MaterialsGuidePage({ onBack }: { onBack: () => void }) {
  return (
    <ArticlePageLayout title="Руководства и книги" onBack={onBack}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <p className="m-0 text-sm text-body-soft">
          Книги и практические инструкции для самостоятельного изучения ({GUIDES.length} материалов).
        </p>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground">
            <BookOpen className="h-3.5 w-3.5" aria-hidden />
            Руководства ({GUIDES.length})
          </span>
          <button
            type="button"
            onClick={() => navigateTo("/materials/prayers")}
            className="inline-flex items-center gap-1.5 rounded-full border border-input bg-background px-3.5 py-1.5 text-xs font-medium text-body transition-colors hover:border-brand hover:text-brand"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden />
            Молитвы ({PRAYERS.length})
          </button>
        </div>
      </div>

      <motion.div
        className="grid gap-5 md:grid-cols-2"
        variants={staggerContainer}
        initial="initial"
        animate="inView"
      >
        {GUIDES.map((guide) => (
          <motion.section
            key={guide.id}
            variants={staggerItem}
            onMouseMove={handleSpotlightMove}
            className="spotlight-card flex flex-col rounded-2xl border border-border bg-background p-5 sm:p-6"
          >
            <div className="mb-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.08em] text-gold-text">
              <span className="rounded-full bg-accent border border-gold-border px-2.5 py-0.5">
                {guide.category}
              </span>
              {guide.author && <span className="text-muted-foreground normal-case tracking-normal">{guide.author}</span>}
            </div>
            <h2 className="mt-0 mb-2.5 text-xl sm:text-2xl font-semibold text-foreground leading-snug">
              {guide.title}
            </h2>
            <p className="mb-5 flex-1 text-sm leading-relaxed text-body">{guide.description}</p>
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-border/80">
              <span className="text-xs text-subtle">DOCX · {guide.sizeKb} КБ</span>
              <a
                href={guide.url}
                download={guide.fileName}
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-medium !text-primary-foreground hover:bg-primary-hover"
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
