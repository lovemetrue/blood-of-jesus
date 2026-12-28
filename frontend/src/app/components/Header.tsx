import { Menu, Moon, Sun, X, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/panov-crest-emblem.webp";
import { MagneticButton } from "@/app/components/EditorialMotion";
import { TEACHING_PAGES } from "@/app/data/teaching";

interface DropdownItem {
  label: string;
  onClick: () => void;
}

interface DropdownMenuProps {
  label: string;
  items: DropdownItem[];
  isOpen: boolean;
  onToggle: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function DropdownMenu({
  label,
  items,
  isOpen,
  onToggle,
  onMouseEnter,
  onMouseLeave,
}: DropdownMenuProps) {
  return (
    <div className="relative" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center gap-1 text-body hover:text-brand transition-colors duration-200 py-1.5 px-0.5 relative group text-sm font-medium"
        aria-expanded={isOpen}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-brand" : "text-subtle group-hover:text-brand"
          }`}
        />
        <span
          className={`absolute bottom-0 left-0 h-[1.5px] bg-primary transition-all duration-200 ${
            isOpen ? "w-full" : "w-0 group-hover:w-full"
          }`}
        />
      </button>

      <div
        className={`absolute top-full left-0 pt-2 z-50 transition-all duration-150 ${
          isOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-1 pointer-events-none"
        }`}
      >
        <div
          className="min-w-[250px] max-h-[70vh] overflow-y-auto overscroll-contain bg-card rounded-xl shadow-[0_20px_45px_-18px_rgba(31,27,24,0.2)] border border-border py-1.5"
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full text-left px-4 py-2 text-[13px] text-body hover:text-brand hover:bg-surface transition-colors duration-150"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Переключатель темы. Класс .dark до первой отрисовки ставит скрипт в index.html. */
function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Хранилище запрещено — тема сработает до перезагрузки
    }
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Тёмная тема"
      aria-pressed={isDark}
      title={isDark ? "Светлая тема" : "Тёмная тема"}
      className="p-2 rounded-full text-body hover:text-brand hover:bg-muted transition-colors"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pathname = window.location.pathname.replace(/\/$/, "") || "/";
  const isOnSubPage = pathname !== "/";

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDropdown = (name: string) => {
    cancelCloseTimer();
    setActiveDropdown(name);
  };

  const scheduleCloseDropdown = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
      closeTimerRef.current = null;
    }, 150);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cancelCloseTimer();
        setActiveDropdown(null);
        setIsMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        cancelCloseTimer();
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      cancelCloseTimer();
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const closeMenus = () => {
    cancelCloseTimer();
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  const navigateToSection = (sectionId: string) => {
    closeMenus();
    if (isOnSubPage) {
      window.history.pushState({}, "", `/#${sectionId}`);
      window.dispatchEvent(new PopStateEvent("popstate"));
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const navigateToPage = (path: string) => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
    closeMenus();
  };

  const teachingItems: DropdownItem[] = TEACHING_PAGES.map(({ path, label }) => ({
    label,
    onClick: () => navigateToPage(path),
  }));

  const materialsItems: DropdownItem[] = [
    { label: "Свидетельства", onClick: () => navigateToPage("/materials/testimonies") },
    { label: "Молитвы", onClick: () => navigateToPage("/materials/prayers") },
    { label: "Руководства", onClick: () => navigateToPage("/materials/guides") },
  ];

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 backdrop-blur-md border-b border-border z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/96 shadow-[0_12px_32px_-22px_rgba(31,27,24,0.24)]"
          : "bg-background/88"
      }`}
    >
      <div className="max-w-[68rem] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-16">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection("home");
            }}
            className="flex items-center gap-3 group shrink-0"
            aria-label="На главную"
          >
            <span className="flex h-10 w-10 items-center justify-center shrink-0">
              <img
                src={logo}
                alt="Кровь Христа — фамильный герб служения"
                className="h-10 w-10 object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            </span>
            <span className="font-editorial text-xl font-semibold text-foreground group-hover:text-brand transition-colors">
              Кровь Христа
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7 ml-auto">
            <button
              type="button"
              onClick={() => navigateToSection("how-it-works")}
              className="text-body hover:text-brand transition-colors duration-200 py-1.5 text-sm font-medium"
            >
              Как проходит
            </button>

            <button
              type="button"
              onClick={() => navigateToPage("/materials/testimonies")}
              className="text-body hover:text-brand transition-colors duration-200 py-1.5 text-sm font-medium"
            >
              Свидетельства
            </button>

            <DropdownMenu
              label="Учение"
              items={teachingItems}
              isOpen={activeDropdown === "teaching"}
              onToggle={() =>
                activeDropdown === "teaching"
                  ? closeMenus()
                  : openDropdown("teaching")
              }
              onMouseEnter={() => openDropdown("teaching")}
              onMouseLeave={scheduleCloseDropdown}
            />

            <DropdownMenu
              label="Материалы"
              items={materialsItems}
              isOpen={activeDropdown === "materials"}
              onToggle={() =>
                activeDropdown === "materials"
                  ? closeMenus()
                  : openDropdown("materials")
              }
              onMouseEnter={() => openDropdown("materials")}
              onMouseLeave={scheduleCloseDropdown}
            />

            <button
              type="button"
              onClick={() => navigateToSection("faq")}
              className="text-body hover:text-brand transition-colors duration-200 py-1.5 text-sm font-medium"
            >
              Вопросы
            </button>

            <MagneticButton
              type="button"
              onClick={() => navigateToSection("contact")}
              className="btn-sheen px-4 py-2 text-xs font-medium bg-primary text-primary-foreground rounded-full hover:bg-primary-hover shadow-sm"
            >
              Связаться
            </MagneticButton>
          </nav>

          <div className="flex items-center gap-1 lg:ml-3">
            <ThemeToggle />
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
              aria-label="Меню"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden transition-all duration-300 ${
            isMenuOpen
              ? "max-h-[calc(100vh-4rem)] overflow-y-auto opacity-100 pb-5"
              : "max-h-0 overflow-hidden opacity-0"
          }`}
        >
          <nav className="space-y-1 pt-2 border-t border-border">
            <button
              type="button"
              onClick={() => navigateToSection("home")}
              className="block w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted rounded-lg"
            >
              Главная
            </button>
            <button
              type="button"
              onClick={() => navigateToSection("how-it-works")}
              className="block w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted rounded-lg"
            >
              Как проходит встреча
            </button>
            <button
              type="button"
              onClick={() => navigateToPage("/materials/testimonies")}
              className="block w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted rounded-lg"
            >
              Свидетельства
            </button>

            <div>
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "teaching" ? null : "teaching")
                }
                className="flex items-center justify-between w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted rounded-lg"
              >
                <span>Учение</span>
                <ChevronDown
                  className={`w-4 h-4 text-gold transition-transform ${
                    activeDropdown === "teaching" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeDropdown === "teaching" && (
                <div className="pl-4 space-y-0.5 py-1">
                  {teachingItems.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.onClick}
                      className="block w-full text-left px-3 py-1.5 text-xs text-body-soft hover:text-brand hover:bg-muted/70 rounded-lg"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "materials" ? null : "materials")
                }
                className="flex items-center justify-between w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted rounded-lg"
              >
                <span>Материалы</span>
                <ChevronDown
                  className={`w-4 h-4 text-gold transition-transform ${
                    activeDropdown === "materials" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeDropdown === "materials" && (
                <div className="pl-4 space-y-0.5 py-1">
                  {materialsItems.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.onClick}
                      className="block w-full text-left px-3 py-1.5 text-xs text-body-soft hover:text-brand hover:bg-muted/70 rounded-lg"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateToSection("faq")}
              className="block w-full text-left px-3 py-2 text-sm text-foreground hover:bg-muted rounded-lg"
            >
              Частые вопросы
            </button>

            <button
              type="button"
              onClick={() => navigateToSection("contact")}
              className="block w-full text-center mt-2 px-4 py-2.5 text-sm bg-primary text-primary-foreground hover:bg-primary-hover rounded-full font-medium transition-colors"
            >
              Связаться с нами
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
