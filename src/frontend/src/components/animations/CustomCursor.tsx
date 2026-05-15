import { useMousePosition } from "@/hooks/useMousePosition";
import { motion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const { x, y } = useMousePosition();
  const [hovered, setHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);

  const springConfig = { stiffness: 400, damping: 40 };
  const ringConfig = { stiffness: 150, damping: 30 };

  const dotX = useSpring(x - 4, springConfig);
  const dotY = useSpring(y - 4, springConfig);
  const ringX = useSpring(x - 20, ringConfig);
  const ringY = useSpring(y - 20, ringConfig);

  useEffect(() => {
    setIsTouch("ontouchstart" in window);
  }, []);

  useEffect(() => {
    if (isTouch) return;
    const update = () => {
      dotX.set(x - 4);
      dotY.set(y - 4);
      ringX.set(x - 20);
      ringY.set(y - 20);
    };
    update();
  }, [x, y, isTouch, dotX, dotY, ringX, ringY]);

  useEffect(() => {
    if (isTouch) return;
    const addHover = () => setHovered(true);
    const removeHover = () => setHovered(false);
    const selectors =
      'a, button, [data-cursor="pointer"], input, select, textarea, label';
    const elements = document.querySelectorAll(selectors);

    for (const el of elements) {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    }

    const observer = new MutationObserver(() => {
      const updated = document.querySelectorAll(selectors);
      for (const el of updated) {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
        el.addEventListener("mouseenter", addHover);
        el.addEventListener("mouseleave", removeHover);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      for (const el of elements) {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      }
      observer.disconnect();
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999] rounded-full bg-white mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          width: hovered ? 12 : 8,
          height: hovered ? 12 : 8,
          transition: "width 0.2s, height 0.2s",
        }}
      />
      {/* Ring */}
      <motion.div
        className="fixed pointer-events-none z-[9998] rounded-full border border-indigo-400"
        style={{
          x: ringX,
          y: ringY,
          width: hovered ? 50 : 40,
          height: hovered ? 50 : 40,
          opacity: hovered ? 0.9 : 0.5,
          transition: "width 0.25s, height 0.25s, opacity 0.2s",
        }}
      />
    </>
  );
}
