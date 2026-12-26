import { Download } from "lucide-react";
import { ArticlePageLayout } from "./ArticlePageLayout";

const guides = [
  {
    title: "Руководство по освобождению (Джон Экхарт)",
    description:
      "Практическое руководство для самостоятельного изучения библейских принципов духовной свободы и молитвы.",
    url: "/materials/Руководство_по_освобождению_Джон_Экхарт.docx",
    fileName: "Руководство_по_освобождению_Джон_Экхарт.docx",
  },
];

export function MaterialsGuidePage({ onBack }: { onBack: () => void }) {
  return (
    <ArticlePageLayout title="Руководства" onBack={onBack}>
      <div className="space-y-6">
        {guides.map((guide) => (
          <section
            key={guide.fileName}
            className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-5 sm:p-6"
          >
            <h2 className="mt-0 mb-3 border-b border-[#E5DDD0] pb-2.5 text-2xl font-semibold text-[#1F1B18]">
              {guide.title}
            </h2>
            <p className="mb-5 leading-relaxed text-[#4A423B]">{guide.description}</p>
            <a
              href={guide.url}
              download={guide.fileName}
              className="inline-flex items-center gap-2 rounded-full bg-[#7C1D2E] px-5 py-2.5 text-sm font-medium !text-[#FFFDF9] transition-colors hover:bg-[#641524]"
            >
              <Download className="w-4 h-4" aria-hidden />
              Скачать документ (.docx)
            </a>
          </section>
        ))}
      </div>
    </ArticlePageLayout>
  );
}
