import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { TeachingPager, TeachingTabs } from "./TeachingNav";

interface ArticlePageLayoutProps {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}

export function ArticlePageLayout({ title, onBack, children }: ArticlePageLayoutProps) {
  // Путь фиксируем при монтировании: пока страница гаснет, адрес в строке уже новый
  const [path] = useState(() => window.location.pathname);

  return (
    <div className="min-h-screen bg-transparent relative pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-brand transition-colors duration-200 mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Вернуться на главную</span>
          </button>
          <div className="h-px w-12 bg-gold mb-4" />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
            {title}
          </h1>
        </div>
        <article className="editorial-surface bg-card rounded-2xl shadow-[0_18px_50px_-24px_rgba(62,38,24,0.16)] p-6 sm:p-9 lg:p-12 border border-border space-y-5 leading-relaxed">
          <TeachingTabs path={path} />
          {children}
          <TeachingPager path={path} />
        </article>
      </div>
    </div>
  );
}
