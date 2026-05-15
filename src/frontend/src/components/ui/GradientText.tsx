import type { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  from?: string;
  via?: string;
  to?: string;
}

export default function GradientText({
  children,
  className = "",
  from = "#6366f1",
  via = "#8b5cf6",
  to = "#ec4899",
}: GradientTextProps) {
  return (
    <span
      className={`inline-block ${className}`}
      style={{
        background: `linear-gradient(135deg, ${from}, ${via}, ${to})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {children}
    </span>
  );
}
