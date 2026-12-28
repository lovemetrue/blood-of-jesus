/**
 * Позиции прокрутки по записям истории. Браузер восстанавливает прокрутку сразу
 * после «Назад», пока на экране ещё уходящая страница: упирается в её высоту и
 * проматывает её на глазах. Поэтому его восстановление выключено, а на место
 * ставит App, когда новая страница появится в DOM.
 */
const STORAGE_KEY = "scrollPositions";

function load(): Map<string, number> {
  try {
    return new Map(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    return new Map();
  }
}

const positions = load();

/** Метка живёт в history.state: один адрес может встречаться в истории несколько раз. */
function currentEntryKey(): string {
  const existing = window.history.state?.scrollKey;
  if (existing) return existing;
  const scrollKey = Math.random().toString(36).slice(2);
  window.history.replaceState({ ...window.history.state, scrollKey }, "");
  return scrollKey;
}

export function trackScrollPositions() {
  window.history.scrollRestoration = "manual";
  const onScroll = () => positions.set(currentEntryKey(), window.scrollY);
  // Чтобы «Назад» работал и после перезагрузки страницы
  const onPageHide = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...positions]));
    } catch {
      // Хранилище запрещено: позиции живут до перезагрузки
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pagehide", onPageHide);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pagehide", onPageHide);
  };
}

/** undefined — эту запись истории не прокручивали. */
export const savedScrollPosition = (state: unknown) =>
  positions.get((state as { scrollKey?: string } | null)?.scrollKey ?? "");
