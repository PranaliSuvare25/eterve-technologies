import GradientText from "@/components/ui/GradientText";
import { techStack } from "@/constants/siteData";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { motion } from "motion/react";
import { useRef } from "react";
import { FaAws } from "react-icons/fa";
import {
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGraphql,
  SiKubernetes,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTypescript,
} from "react-icons/si";

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; style?: React.CSSProperties }>
> = {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiAmazonwebservices: FaAws,
  SiDocker,
  SiKubernetes,
  SiFlutter,
  SiGraphql,
  SiRedis,
  SiNginx,
  SiFirebase,
};

function TechPill({ tech }: { tech: (typeof techStack)[number] }) {
  const Icon = iconMap[tech.icon];
  return (
    <div
      className="group flex items-center gap-3 px-5 py-3 mx-3 shrink-0 rounded-2xl
        border border-white/10 bg-white/[0.04] backdrop-blur-md
        cursor-default select-none
        transition-all duration-300
        hover:border-white/25 hover:bg-white/[0.08]
        hover:shadow-[0_0_24px_rgba(99,102,241,0.35)]"
      style={{ minWidth: 140 }}
      data-ocid={`tech.item.${tech.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
    >
      {Icon ? (
        <Icon
          size={22}
          style={{
            color: tech.color,
            filter: `drop-shadow(0 0 6px ${tech.color}80)`,
          }}
        />
      ) : (
        <span
          className="w-5 h-5 rounded-full"
          style={{ background: tech.color }}
        />
      )}
      <span className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors whitespace-nowrap">
        {tech.name}
      </span>
    </div>
  );
}

function ScrollRow({
  items,
  direction,
}: { items: typeof techStack; direction: "left" | "right" }) {
  // Duplicate 3× for a seamless loop
  const doubled = [...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden">
      {/* fade masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10
        bg-gradient-to-r from-[#0d0d1a] to-transparent"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10
        bg-gradient-to-l from-[#0d0d1a] to-transparent"
      />
      <div
        className={`flex ${
          direction === "left" ? "animate-slide-left" : "animate-slide-right"
        } hover:[animation-play-state:paused] py-2`}
        style={{ width: "max-content" }}
      >
        {doubled.map((tech, i) => (
          <TechPill key={`${tech.name}-${i}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

export default function TechnologiesSection() {
  const row1 = techStack.slice(0, 8);
  const row2 = techStack.slice(8);

  return (
    <section
      id="technologies"
      className="relative py-28 overflow-hidden"
      style={{ background: "#0d0d1a" }}
      data-ocid="technologies.section"
    >
      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full
          bg-indigo-600/10 blur-[120px]"
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full
          bg-purple-600/10 blur-[100px]"
        />
      </div>

      {/* Section header */}
      <motion.div
        className="relative z-10 text-center mb-16 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
      >
        <motion.p
          variants={fadeInUp}
          className="text-xs font-bold uppercase tracking-[0.3em] text-indigo-400 mb-4"
        >
          Tech Stack
        </motion.p>
        <motion.h2
          variants={fadeInUp}
          className="text-4xl md:text-5xl font-black text-white"
        >
          Technologies{" "}
          <GradientText className="font-black">We Master</GradientText>
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          className="mt-4 text-white/50 text-lg max-w-xl mx-auto"
        >
          A battle-tested stack covering every layer of modern software
          delivery.
        </motion.p>
      </motion.div>

      {/* Scrolling rows */}
      <div className="relative z-10 flex flex-col gap-5">
        <ScrollRow items={row1} direction="left" />
        <ScrollRow items={row2} direction="right" />
      </div>
    </section>
  );
}
