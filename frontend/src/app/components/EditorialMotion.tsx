import React from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from "motion/react";

/**
 * Тонкая пружинная нить прогресса чтения в цветах античного золота и бургунди.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-16 left-0 right-0 z-[55] h-[2px] origin-left bg-gradient-to-r from-gold via-brand to-gold"
    />
  );
}

/** Очередь карточки в ряду для класса .reveal (см. theme.css). */
export const revealOrder = (index: number) => ({ "--d": index }) as React.CSSProperties;

/** Абзац, который проявляется слово за словом вслед за скроллом (.reveal-words в theme.css). */
export function RevealWords({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={`reveal-words ${className}`}>
      {words.map((word, i) => (
        <span key={i} style={{ "--p": i / words.length } as React.CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
}

/**
 * Тактильная «магнитная» кнопка с пружинным возвратом и мягким кликом.
 * На тач-экранах магнитное смещение отключается, остаётся только плавный tap.
 */
export function MagneticButton({
  strength = 0.18,
  className = "",
  onMouseMove,
  onMouseLeave,
  children,
  ...props
}: MagneticButtonProps) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-6, Math.min(6, dx * strength)));
    rawY.set(Math.max(-4, Math.min(4, dy * strength)));
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      style={{ x, y }}
      whileTap={{ scale: 0.975 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}

/**
 * Обработчик cursor-spotlight: записывает --mx / --my напрямую в DOM-стиль
 * без перерисовки React-компонента (60–120 FPS).
 */
export function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
