import { ChevronLeft, ChevronRight } from "lucide-react";
import { TEACHING_GROUPS, TEACHING_PAGES } from "../data/teaching";

const pill = "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors";
const idle = "border border-input bg-background text-body hover:border-brand hover:text-brand";

/** Блоки «Учения» и страницы внутри текущего блока. Клики по ссылкам перехватывает App. */
export function TeachingTabs({ path }: { path: string }) {
  const current = TEACHING_GROUPS.find((group) => group.pages.some((page) => page.path === path));
  if (!current) return null;

  return (
    <nav aria-label="Разделы учения" className="mb-6 space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        {TEACHING_GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <a
              key={group.title}
              href={group.pages[0].path}
              aria-current={group === current ? "true" : undefined}
              className={`${pill} ${group === current ? "bg-primary text-primary-foreground" : idle}`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden />
              {group.title} ({group.pages.length})
            </a>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        {current.pages.map((page) => (
          <a
            key={page.path}
            href={page.path}
            aria-current={page.path === path ? "page" : undefined}
            className={`${pill} ${page.path === path ? "bg-foreground text-card" : idle}`}
          >
            {page.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

/** Листание по всему «Учению» подряд, через границы блоков. */
export function TeachingPager({ path }: { path: string }) {
  const index = TEACHING_PAGES.findIndex((page) => page.path === path);
  if (index === -1) return null;
  const prev = TEACHING_PAGES[index - 1];
  const next = TEACHING_PAGES[index + 1];

  return (
    <nav
      aria-label="Листать учение"
      className="mt-8 grid grid-cols-2 items-center gap-3 border-t border-border pt-5 sm:grid-cols-[1fr_auto_1fr]"
    >
      <span className="order-first col-span-2 text-center text-xs font-medium text-muted-foreground sm:order-none sm:col-span-1 sm:col-start-2 sm:row-start-1">
        {index + 1} / {TEACHING_PAGES.length}
      </span>
      {prev && (
        <a href={prev.path} rel="prev" className={`${pill} ${idle} col-start-1 justify-self-start sm:row-start-1`}>
          <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden />
          {prev.label}
        </a>
      )}
      {next && (
        <a href={next.path} rel="next" className={`${pill} ${idle} col-start-2 justify-self-end text-right sm:col-start-3 sm:row-start-1`}>
          {next.label}
          <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
        </a>
      )}
    </nav>
  );
}
