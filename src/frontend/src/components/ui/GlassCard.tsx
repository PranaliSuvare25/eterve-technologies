import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  glow = false,
  hover = false,
}: GlassCardProps) {
  return (
    <div
      className={[
        "relative rounded-2xl backdrop-blur-xl",
        "border border-white/10",
        "bg-white/[0.04]",
        glow
          ? "shadow-[0_0_40px_rgba(99,102,241,0.15)]"
          : "shadow-2xl shadow-black/40",
        hover
          ? "transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:shadow-[0_0_50px_rgba(99,102,241,0.2)]"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
