import AnimatedCounter from "@/components/animations/AnimatedCounter";
import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import { whyChooseUs } from "@/constants/siteData";
import {
  fadeInLeft,
  fadeInRight,
  fadeInUp,
  staggerContainer,
} from "@/utils/animations";
import {
  Award,
  Briefcase,
  Clock,
  Code2,
  Lightbulb,
  Star,
  Users,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const iconMap: Record<
  string,
  React.ComponentType<{
    size?: number;
    className?: string;
    style?: React.CSSProperties;
  }>
> = {
  Code2,
  Clock,
  Star,
  Lightbulb,
};

const skillBars = [
  { label: "Web Development", value: 95, color: "#6366f1" },
  { label: "Mobile Development", value: 90, color: "#8b5cf6" },
  { label: "UI/UX Design", value: 88, color: "#ec4899" },
  { label: "Cloud Solutions", value: 85, color: "#06b6d4" },
  { label: "AI & Machine Learning", value: 80, color: "#10b981" },
];

const bottomMetrics = [
  { value: 500, suffix: "+", label: "Projects Completed", icon: Briefcase },
  { value: 250, suffix: "+", label: "Happy Clients", icon: Users },
  { value: 98, suffix: "%", label: "Satisfaction Rate", icon: Star },
  { value: 8, suffix: "+", label: "Awards Won", icon: Award },
];

function SkillBar({
  label,
  value,
  color,
  index,
}: {
  label: string;
  value: number;
  color: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-white/80">{label}</span>
        <span className="text-sm font-bold" style={{ color }}>
          {value}%
        </span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}cc, ${color})` }}
          initial={{ width: "0%" }}
          animate={isInView ? { width: `${value}%` } : { width: "0%" }}
          transition={{
            duration: 1.2,
            delay: index * 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>
    </div>
  );
}

function FeatureCard({
  item,
  index,
}: {
  item: (typeof whyChooseUs)[0];
  index: number;
}) {
  const Icon = iconMap[item.icon] ?? Code2;
  const palette = ["#6366f1", "#8b5cf6", "#ec4899", "#06b6d4"];
  const color = palette[index % palette.length];

  return (
    <motion.div variants={fadeInUp}>
      <GlassCard hover className="relative p-6 h-full">
        <div className="flex items-start gap-4">
          <div
            className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: `${color}22`, border: `1px solid ${color}44` }}
          >
            <Icon size={22} style={{ color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3 mb-2">
              <h3 className="font-bold text-white text-base leading-tight">
                {item.title}
              </h3>
              <div className="flex-shrink-0" style={{ color }}>
                <span className="text-xl font-black">
                  <AnimatedCounter
                    value={item.progress}
                    suffix="%"
                    duration={1800}
                  />
                </span>
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-[1px] rounded-b-2xl opacity-60"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          }}
        />
      </GlassCard>
    </motion.div>
  );
}

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative py-28 overflow-hidden">
      {/* Ambient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0a0a0f 0%, #0d0d1a 50%, #0a0a0f 100%)",
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(236,72,153,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-4">
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border"
              style={{
                color: "#6366f1",
                borderColor: "rgba(99,102,241,0.3)",
                background: "rgba(99,102,241,0.08)",
              }}
            >
              Why Choose Us
            </span>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white mb-5"
          >
            Why Companies Choose <GradientText>Eterve</GradientText>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            We combine deep technical expertise with relentless focus on
            outcomes — building software that drives real business results.
          </motion.p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Left: Feature comparison cards */}
          <motion.div
            className="space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeInLeft}
              className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-6"
            >
              Our Strengths
            </motion.p>
            {whyChooseUs.map((item, i) => (
              <FeatureCard key={item.title} item={item} index={i} />
            ))}
          </motion.div>

          {/* Right: Skill progress bars */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeInRight}
              className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-6"
            >
              Expertise Breakdown
            </motion.p>
            <GlassCard glow className="p-8">
              <div className="space-y-7">
                {skillBars.map((bar, i) => (
                  <SkillBar key={bar.label} {...bar} index={i} />
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-white/30 text-xs text-center">
                  Based on 500+ delivered projects across all verticals
                </p>
              </div>
              <div
                className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-[60px] pointer-events-none"
                style={{ background: "rgba(99,102,241,0.12)" }}
              />
            </GlassCard>
          </motion.div>
        </div>

        {/* Bottom metric counters */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {bottomMetrics.map(({ value, suffix, label, icon: Icon }) => (
            <motion.div key={label} variants={fadeInUp}>
              <GlassCard hover className="p-6 text-center group">
                <div className="flex justify-center mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: "rgba(99,102,241,0.12)",
                      border: "1px solid rgba(99,102,241,0.2)",
                    }}
                  >
                    <Icon size={18} className="text-indigo-400" />
                  </div>
                </div>
                <div
                  className="text-3xl font-black mb-1"
                  style={{
                    background:
                      "linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  <AnimatedCounter
                    value={value}
                    suffix={suffix}
                    duration={2000}
                  />
                </div>
                <p className="text-white/45 text-xs font-medium">{label}</p>
                <div
                  className="absolute bottom-0 left-0 right-0 h-[1px] rounded-b-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #6366f1, #8b5cf6, transparent)",
                  }}
                />
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
