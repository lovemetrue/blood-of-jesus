import React, { useEffect, useRef, useState } from "react";
import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";
import {
  cancelFrame,
  frame,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from "motion/react";

/**
 * Бархатный инерционный скролл Lenis, синхронизированный с frame loop Motion.
 * Автоматически отключается при prefers-reduced-motion и не мешает внутреннему
 * скроллу модальных окон ([role="dialog"]) и длинных выпадающих списков.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }
    frame.update(update, true);
    return () => cancelFrame(update);
  }, [reducedMotion]);

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
        anchors: true,
        prevent: (node) =>
          Boolean(
            node.closest('[role="dialog"]') ||
              node.closest("[data-lenis-prevent]")
          ),
      }}
    >
      {children}
    </ReactLenis>
  );
}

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
      className="pointer-events-none fixed top-16 left-0 right-0 z-[55] h-[2px] origin-left bg-gradient-to-r from-[#9E7B47] via-[#7C1D2E] to-[#9E7B47]"
    />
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
