/**
 * Общие варианты анимаций Motion в стиле Warm Editorial Light.
 * Кривая [0.22, 1, 0.36, 1] даёт благородное «журнальное» замедление без рывков.
 */

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.38, ease: EDITORIAL_EASE },
};

export const fadeSlideUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  inView: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: EDITORIAL_EASE },
};

export const viewportOnce = { once: true, amount: 0.12 };

export const hoverScale = {
  whileHover: { scale: 1.02, y: -2 },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.22, ease: EDITORIAL_EASE },
};

export const hoverScaleCrimson = {
  whileHover: {
    scale: 1.02,
    y: -2,
    boxShadow: "0 16px 32px -14px rgba(124, 29, 46, 0.45)",
  },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.22, ease: EDITORIAL_EASE },
};

export const staggerContainer = {
  initial: {},
  inView: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 16 },
  inView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: EDITORIAL_EASE },
  },
};
