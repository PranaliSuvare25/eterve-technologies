import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import {
  fadeInLeft,
  fadeInRight,
  fadeInUp,
  scaleIn,
  staggerContainer,
} from "@/utils/animations";
import {
  Eye,
  Lightbulb,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const milestones = [
  {
    year: "2016",
    event: "Founded",
    description:
      "Eterve was born in San Francisco with a four-person team and a singular mission: build world-class software for tomorrow's market leaders.",
    accent: "#6366f1",
    side: "left" as const,
  },
  {
    year: "2018",
    event: "Expanded",
    description:
      "Opened our second engineering hub in Austin and grew to 40+ engineers after delivering 100 successful projects across fintech and healthcare.",
    accent: "#8b5cf6",
    side: "right" as const,
  },
  {
    year: "2020",
    event: "Global Reach",
    description:
      "Served clients across 18 countries, partnered with AWS and Microsoft as a certified cloud solutions provider, and crossed $10M ARR.",
    accent: "#ec4899",
    side: "left" as const,
  },
  {
    year: "2023",
    event: "AI-Powered",
    description:
      "Launched our dedicated AI & ML practice, integrating large language models and computer vision into enterprise platforms for 50+ clients.",
    accent: "#06b6d4",
    side: "right" as const,
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We invest 20% of engineering time in R&D, constantly exploring emerging technologies to bring cutting-edge solutions to every client.",
    color: "#6366f1",
  },
  {
    icon: Trophy,
    title: "Excellence",
    description:
      ">85% test coverage, peer code review on every PR, and zero tolerance for technical debt — quality is non-negotiable at Eterve.",
    color: "#8b5cf6",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We embed into your team, not above it. Transparent communication, shared ownership, and genuine partnership drive every engagement.",
    color: "#ec4899",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "Fixed-fee transparency, full IP transfer on payment, and NDA-first — we earn trust through consistent honesty, not just promises.",
    color: "#06b6d4",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-indigo-600/8 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-purple-600/8 blur-[100px]" />
      </div>

      <div className="section-container relative z-10">
        {/* ── Header ── */}
        <motion.div
          className="text-center mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            About Us
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Building the Future,{" "}
            <GradientText>One Pixel at a Time</GradientText>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Since 2016, Eterve Technologies has been at the intersection of
            design and engineering — crafting digital products that move
            markets, delight users, and stand the test of scale.
          </motion.p>
        </motion.div>

        {/* ── Timeline ── */}
        <motion.div
          className="relative mb-28"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          data-ocid="about.timeline"
        >
          {/* Centre line — desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
          {/* Left line — mobile */}
          <div className="md:hidden absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

          <div className="flex flex-col gap-12">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                variants={m.side === "left" ? fadeInLeft : fadeInRight}
                className="relative"
                data-ocid={`about.timeline.item.${i + 1}`}
              >
                {/* Mobile card */}
                <div className="md:hidden flex items-start gap-5">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10"
                    style={{
                      background: `${m.accent}18`,
                      border: `2px solid ${m.accent}50`,
                      color: m.accent,
                    }}
                  >
                    {m.year.slice(2)}
                  </div>
                  <GlassCard className="p-5 flex-1" hover>
                    <div
                      className="text-xs font-semibold uppercase tracking-widest mb-1"
                      style={{ color: m.accent }}
                    >
                      {m.year}
                    </div>
                    <div className="text-white font-bold text-lg mb-2">
                      {m.event}
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {m.description}
                    </p>
                  </GlassCard>
                </div>

                {/* Desktop alternating layout */}
                <div className="hidden md:flex w-full items-center gap-0">
                  {m.side === "left" ? (
                    <>
                      <div className="w-1/2 pr-12 flex justify-end">
                        <GlassCard className="p-6 max-w-sm w-full" hover>
                          <div
                            className="text-xs font-semibold uppercase tracking-widest mb-1"
                            style={{ color: m.accent }}
                          >
                            {m.year}
                          </div>
                          <div className="text-white font-bold text-xl mb-2">
                            {m.event}
                          </div>
                          <p className="text-white/60 text-sm leading-relaxed">
                            {m.description}
                          </p>
                        </GlassCard>
                      </div>
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10 -mx-7"
                        style={{
                          background: "#0a0a0f",
                          border: `2px solid ${m.accent}60`,
                          color: m.accent,
                          boxShadow: `0 0 20px ${m.accent}30`,
                        }}
                      >
                        {m.year}
                      </div>
                      <div className="w-1/2 pl-12" />
                    </>
                  ) : (
                    <>
                      <div className="w-1/2 pr-12" />
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10 -mx-7"
                        style={{
                          background: "#0a0a0f",
                          border: `2px solid ${m.accent}60`,
                          color: m.accent,
                          boxShadow: `0 0 20px ${m.accent}30`,
                        }}
                      >
                        {m.year}
                      </div>
                      <div className="w-1/2 pl-12 flex justify-start">
                        <GlassCard className="p-6 max-w-sm w-full" hover>
                          <div
                            className="text-xs font-semibold uppercase tracking-widest mb-1"
                            style={{ color: m.accent }}
                          >
                            {m.year}
                          </div>
                          <div className="text-white font-bold text-xl mb-2">
                            {m.event}
                          </div>
                          <p className="text-white/60 text-sm leading-relaxed">
                            {m.description}
                          </p>
                        </GlassCard>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Values ── */}
        <motion.div
          className="mb-24"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-3">
              Our <GradientText>Core Values</GradientText>
            </h3>
            <p className="text-white/50 max-w-lg mx-auto">
              The principles that guide every decision, every line of code,
              every client relationship.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title} variants={scaleIn} custom={i}>
                  <GlassCard className="p-6 h-full group" hover>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `${v.color}18`,
                        border: `1px solid ${v.color}30`,
                      }}
                    >
                      <Icon
                        size={22}
                        style={{ color: v.color }}
                        className="group-hover:drop-shadow-[0_0_8px_currentColor] transition-all duration-300"
                      />
                    </div>
                    <h4 className="text-white font-bold text-lg mb-2">
                      {v.title}
                    </h4>
                    <p className="text-white/55 text-sm leading-relaxed">
                      {v.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ── Mission & Vision ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.div variants={fadeInLeft}>
            <GlassCard className="p-8 h-full relative overflow-hidden" glow>
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-indigo-500/10 blur-3xl -mr-10 -mt-10 pointer-events-none" />
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{
                  background: "rgba(99,102,241,0.15)",
                  border: "1px solid rgba(99,102,241,0.3)",
                }}
              >
                <Target size={26} className="text-indigo-400" />
              </div>
              <div className="text-indigo-400 text-xs font-semibold uppercase tracking-widest mb-3">
                Our Mission
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Empower Through Technology
              </h3>
              <p className="text-white/60 leading-relaxed">
                To accelerate the world's transition to intelligent,
                human-centered software — by combining engineering rigor with
                design empathy to deliver products that genuinely improve how
                people live and work.
              </p>
            </GlassCard>
          </motion.div>
          <motion.div variants={fadeInRight}>
            <GlassCard className="p-8 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-purple-500/10 blur-3xl -mr-10 -mt-10 pointer-events-none" />
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{
                  background: "rgba(139,92,246,0.15)",
                  border: "1px solid rgba(139,92,246,0.3)",
                }}
              >
                <Eye size={26} className="text-purple-400" />
              </div>
              <div className="text-purple-400 text-xs font-semibold uppercase tracking-widest mb-3">
                Our Vision
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                A World-Class Digital Studio
              </h3>
              <p className="text-white/60 leading-relaxed">
                To be the most trusted technology partner for high-growth
                companies globally — known not just for what we build, but for
                how: with craftsmanship, transparency, and a relentless focus on
                outcomes.
              </p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
