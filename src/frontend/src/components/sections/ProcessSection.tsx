import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import { processSteps } from "@/constants/siteData";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import {
  CheckCircle,
  Map as MapIcon,
  Pen,
  Rocket,
  Search,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef } from "react";

const iconMap: Record<string, React.ElementType> = {
  Search,
  Map: MapIcon,
  Pen,
  Terminal,
  CheckCircle,
  Rocket,
};

const stepColors = [
  {
    glow: "rgba(99,102,241,0.5)",
    border: "rgba(99,102,241,0.6)",
    bg: "from-indigo-500 to-purple-500",
  },
  {
    glow: "rgba(139,92,246,0.5)",
    border: "rgba(139,92,246,0.6)",
    bg: "from-purple-500 to-violet-500",
  },
  {
    glow: "rgba(236,72,153,0.5)",
    border: "rgba(236,72,153,0.6)",
    bg: "from-pink-500 to-fuchsia-500",
  },
  {
    glow: "rgba(99,102,241,0.5)",
    border: "rgba(99,102,241,0.6)",
    bg: "from-indigo-500 to-blue-500",
  },
  {
    glow: "rgba(6,182,212,0.5)",
    border: "rgba(6,182,212,0.6)",
    bg: "from-cyan-500 to-blue-500",
  },
  {
    glow: "rgba(16,185,129,0.5)",
    border: "rgba(16,185,129,0.6)",
    bg: "from-emerald-500 to-teal-500",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0d0d1a 0%, #0a0a0f 100%)",
      }}
    >
      {/* ambient orbs */}
      <div
        className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full -translate-y-1/2 blur-3xl opacity-10"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
      />
      <div
        className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full -translate-y-1/2 blur-3xl opacity-10"
        style={{ background: "radial-gradient(circle, #ec4899, transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeInUp}
            className="text-sm font-semibold tracking-widest uppercase text-indigo-400 mb-3"
          >
            HOW WE WORK
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white mb-5"
          >
            Our Proven <GradientText>Process</GradientText>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            A battle-tested workflow that transforms ideas into production-grade
            software — on time, every time.
          </motion.p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          {/* Connecting line */}
          <div
            className="relative flex items-start justify-between mb-0"
            ref={lineRef}
          >
            {/* background track */}
            <div className="absolute top-[2.25rem] left-[8.33%] right-[8.33%] h-[2px] bg-white/5 rounded-full" />
            {/* animated fill */}
            <motion.div
              className="absolute top-[2.25rem] left-[8.33%] h-[2px] rounded-full origin-left"
              style={{
                right: "8.33%",
                background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899)",
              }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{
                duration: 1.4,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {/* Step icons row */}
            <motion.div
              className="relative z-10 w-full flex justify-between"
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={staggerContainer}
            >
              {processSteps.map((step, i) => {
                const Icon = iconMap[step.icon];
                const color = stepColors[i];
                return (
                  <motion.div
                    key={step.step}
                    className="flex flex-col items-center w-[16.66%]"
                    variants={fadeInUp}
                    custom={i}
                  >
                    {/* numbered icon circle */}
                    <motion.div
                      className={`relative w-[4.5rem] h-[4.5rem] rounded-full bg-gradient-to-br ${color.bg} flex items-center justify-center mb-6 cursor-default flex-shrink-0`}
                      whileHover={{
                        scale: 1.15,
                        boxShadow: `0 0 40px ${color.glow}, 0 0 80px ${color.glow}40`,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                      <span
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#0a0a0f] border text-[10px] font-bold text-white flex items-center justify-center"
                        style={{ borderColor: color.border }}
                      >
                        {i + 1}
                      </span>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Step cards row */}
          <motion.div
            className="grid grid-cols-6 gap-3 mt-2"
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
          >
            {processSteps.map((step, i) => {
              const color = stepColors[i];
              return (
                <motion.div
                  key={step.step}
                  variants={fadeInUp}
                  whileHover={{
                    y: -6,
                    boxShadow: `0 20px 60px ${color.glow}40`,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group"
                >
                  <GlassCard
                    className="p-5 h-full group-hover:border-white/20"
                    hover
                  >
                    <p
                      className="text-3xl font-black mb-2 opacity-20 group-hover:opacity-40 transition-opacity"
                      style={{ color: "#fff" }}
                    >
                      {step.step}
                    </p>
                    <h3 className="text-white font-bold text-base mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white/45 text-xs leading-relaxed">
                      {step.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Mobile Vertical Stepper */}
        <motion.div
          className="lg:hidden flex flex-col gap-0"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {processSteps.map((step, i) => {
            const Icon = iconMap[step.icon];
            const color = stepColors[i];
            const isLast = i === processSteps.length - 1;
            return (
              <motion.div
                key={step.step}
                variants={fadeInUp}
                className="flex gap-5"
              >
                {/* Left: icon + vertical connector */}
                <div className="flex flex-col items-center">
                  <motion.div
                    className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${color.bg} flex items-center justify-center flex-shrink-0`}
                    whileHover={{
                      scale: 1.1,
                      boxShadow: `0 0 30px ${color.glow}`,
                    }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                    <span
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#0a0a0f] border text-[10px] font-bold text-white flex items-center justify-center"
                      style={{ borderColor: color.border }}
                    >
                      {i + 1}
                    </span>
                  </motion.div>
                  {!isLast && (
                    <motion.div
                      className="w-0.5 flex-1 mt-1 mb-1 origin-top"
                      style={{
                        background: `linear-gradient(180deg, ${color.border}, rgba(255,255,255,0.05))`,
                      }}
                      initial={{ scaleY: 0 }}
                      animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.3 + i * 0.12,
                        ease: "easeOut",
                      }}
                    />
                  )}
                </div>

                {/* Right: card */}
                <div className={`pb-6 flex-1 ${isLast ? "" : ""}`}>
                  <GlassCard className="p-5" hover>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-white/25 font-black text-xl">
                        {step.step}
                      </span>
                      <h3 className="text-white font-bold text-base">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </GlassCard>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
