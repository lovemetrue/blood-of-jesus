import { Menu, X, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/panov-crest-emblem.webp";
import { MagneticButton } from "@/app/components/EditorialMotion";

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
        className="flex items-center gap-1 text-[#4A423B] hover:text-[#7C1D2E] transition-colors duration-200 py-1.5 px-0.5 relative group text-sm font-medium"
        aria-expanded={isOpen}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#7C1D2E]" : "text-[#8A7F75] group-hover:text-[#7C1D2E]"
          }`}
        />
        <span
          className={`absolute bottom-0 left-0 h-[1.5px] bg-[#7C1D2E] transition-all duration-200 ${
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
          data-lenis-prevent
          className="min-w-[250px] max-h-[70vh] overflow-y-auto bg-[#FFFDF9] rounded-xl shadow-[0_20px_45px_-18px_rgba(31,27,24,0.2)] border border-[#E5DDD0] py-1.5"
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full text-left px-4 py-2 text-[13px] text-[#4A423B] hover:text-[#7C1D2E] hover:bg-[#F6F0E5] transition-colors duration-150"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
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

  const teachingItems: DropdownItem[] = [
    { label: "Любовь к Богу", onClick: () => navigateToPage("/love/god") },
    { label: "Любовь к себе", onClick: () => navigateToPage("/love/self") },
    { label: "Любовь к ближнему", onClick: () => navigateToPage("/love/neighbor") },
    { label: "Вера в обетования", onClick: () => navigateToPage("/faith/promises") },
    { label: "Вера в наследие", onClick: () => navigateToPage("/faith/inheritance") },
    { label: "Завет спасения", onClick: () => navigateToPage("/covenant/salvation") },
    { label: "Завет посвящения", onClick: () => navigateToPage("/covenant/dedication") },
    { label: "Завет даяния", onClick: () => navigateToPage("/covenant/giving") },
    { label: "Свобода от демонического угнетения", onClick: () => navigateToPage("/freedom/demonic") },
    { label: "Свобода от проклятий", onClick: () => navigateToPage("/freedom/curses") },
  ];

  const materialsItems: DropdownItem[] = [
    { label: "Свидетельства", onClick: () => navigateToPage("/materials/testimonies") },
    { label: "Молитвы", onClick: () => navigateToPage("/materials/prayers") },
    { label: "Руководства", onClick: () => navigateToPage("/materials/guides") },
  ];

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 backdrop-blur-md border-b border-[#E5DDD0] z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF7F2]/96 shadow-[0_12px_32px_-22px_rgba(31,27,24,0.24)]"
          : "bg-[#FAF7F2]/88"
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
                className="h-10 w-10 object-contain mix-blend-multiply"
              />
            </span>
            <span className="font-editorial text-xl font-semibold text-[#1F1B18] group-hover:text-[#7C1D2E] transition-colors">
              Кровь Христа
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-7 ml-auto">
            <button
              type="button"
              onClick={() => navigateToSection("how-it-works")}
              className="text-[#4A423B] hover:text-[#7C1D2E] transition-colors duration-200 py-1.5 text-sm font-medium"
            >
              Как проходит
            </button>

            <button
              type="button"
              onClick={() => navigateToPage("/materials/testimonies")}
              className="text-[#4A423B] hover:text-[#7C1D2E] transition-colors duration-200 py-1.5 text-sm font-medium"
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
              className="text-[#4A423B] hover:text-[#7C1D2E] transition-colors duration-200 py-1.5 text-sm font-medium"
            >
              Вопросы
            </button>

            <MagneticButton
              type="button"
              onClick={() => navigateToSection("contact")}
              className="btn-sheen px-4 py-2 text-xs font-medium bg-[#7C1D2E] text-[#FFFDF9] rounded-full hover:bg-[#641524] shadow-sm"
            >
              Связаться
            </MagneticButton>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#1F1B18] hover:bg-[#EFE7DA] transition-colors"
            aria-label="Меню"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden transition-all duration-300 ${
            isMenuOpen
              ? "max-h-[calc(100vh-4rem)] overflow-y-auto opacity-100 pb-5"
              : "max-h-0 overflow-hidden opacity-0"
          }`}
        >
          <nav className="space-y-1 pt-2 border-t border-[#E5DDD0]">
            <button
              type="button"
              onClick={() => navigateToSection("home")}
              className="block w-full text-left px-3 py-2 text-sm text-[#1F1B18] hover:bg-[#EFE7DA] rounded-lg"
            >
              Главная
            </button>
            <button
              type="button"
              onClick={() => navigateToSection("how-it-works")}
              className="block w-full text-left px-3 py-2 text-sm text-[#1F1B18] hover:bg-[#EFE7DA] rounded-lg"
            >
              Как проходит встреча
            </button>
            <button
              type="button"
              onClick={() => navigateToPage("/materials/testimonies")}
              className="block w-full text-left px-3 py-2 text-sm text-[#1F1B18] hover:bg-[#EFE7DA] rounded-lg"
            >
              Свидетельства
            </button>

            <div>
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "teaching" ? null : "teaching")
                }
                className="flex items-center justify-between w-full text-left px-3 py-2 text-sm text-[#1F1B18] hover:bg-[#EFE7DA] rounded-lg"
              >
                <span>Учение</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#9E7B47] transition-transform ${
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
                      className="block w-full text-left px-3 py-1.5 text-xs text-[#575049] hover:text-[#7C1D2E] hover:bg-[#EFE7DA]/70 rounded-lg"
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
                className="flex items-center justify-between w-full text-left px-3 py-2 text-sm text-[#1F1B18] hover:bg-[#EFE7DA] rounded-lg"
              >
                <span>Материалы</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#9E7B47] transition-transform ${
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
                      className="block w-full text-left px-3 py-1.5 text-xs text-[#575049] hover:text-[#7C1D2E] hover:bg-[#EFE7DA]/70 rounded-lg"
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
              className="block w-full text-left px-3 py-2 text-sm text-[#1F1B18] hover:bg-[#EFE7DA] rounded-lg"
            >
              Частые вопросы
            </button>

            <button
              type="button"
              onClick={() => navigateToSection("contact")}
              className="block w-full text-center mt-2 px-4 py-2.5 text-sm bg-[#7C1D2E] text-[#FFFDF9] hover:bg-[#641524] rounded-full font-medium transition-colors"
            >
              Связаться с нами
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
