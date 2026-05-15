import { useInView } from "motion/react";
import { useRef } from "react";

export function useScrollAnimation(options?: {
  threshold?: number;
  once?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    margin: "-10% 0px -10% 0px",
    once: options?.once ?? true,
    amount: options?.threshold ?? 0.15,
  });

  return { ref, isInView };
}
