import AnimatedCounter from "@/components/animations/AnimatedCounter";
import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import { heroRoles, siteStats } from "@/constants/siteData";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import {
  Brain,
  Cloud,
  Code,
  Database,
  Palette,
  Smartphone,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

const floatingIcons = [
  {
    Icon: Code,
    label: "Web Dev",
    color: "#6366f1",
    x: "-18%",
    y: "18%",
    delay: 0,
  },
  {
    Icon: Smartphone,
    label: "Mobile",
    color: "#8b5cf6",
    x: "80%",
    y: "15%",
    delay: 0.3,
  },
  {
    Icon: Cloud,
    label: "Cloud",
    color: "#06b6d4",
    x: "-14%",
    y: "62%",
    delay: 0.6,
  },
  {
    Icon: Brain,
    label: "AI / ML",
    color: "#10b981",
    x: "82%",
    y: "58%",
    delay: 0.9,
  },
  {
    Icon: Palette,
    label: "UI/UX",
    color: "#ec4899",
    x: "12%",
    y: "82%",
    delay: 1.2,
  },
  {
    Icon: Database,
    label: "Database",
    color: "#f59e0b",
    x: "72%",
    y: "80%",
    delay: 1.5,
  },
];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    const current = heroRoles[roleIndex];

    const tick = () => {
      if (!isDeleting) {
        if (displayed.length < current.length) {
          setDisplayed(current.slice(0, displayed.length + 1));
          timeoutRef.current = setTimeout(tick, 75);
        } else {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(current.slice(0, displayed.length - 1));
          timeoutRef.current = setTimeout(tick, 40);
        } else {
          setIsDeleting(false);
          setRoleIndex((i) => (i + 1) % heroRoles.length);
        }
      }
    };

    timeoutRef.current = setTimeout(tick, 80);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, isDeleting, roleIndex]);

  return (
    <span
      className="inline-flex items-center gap-0.5"
      style={{
        background: "linear-gradient(135deg, #818cf8, #a78bfa, #f472b6)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {displayed}
      <span
        className="inline-block w-0.5 h-[0.85em] -mb-px"
        style={{ background: "linear-gradient(to bottom, #818cf8, #f472b6)" }}
      />
    </span>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacityParallax = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-ocid="hero.section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#0a0a0f" }}
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.22) 0%, transparent 70%), " +
              "radial-gradient(ellipse 60% 50% at 80% 60%, rgba(139,92,246,0.15) 0%, transparent 65%), " +
              "radial-gradient(ellipse 50% 40% at 20% 80%, rgba(236,72,153,0.12) 0%, transparent 60%), " +
              "#0a0a0f",
          }}
        />
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: 600,
            height: 600,
            top: "-15%",
            left: "50%",
            x: "-50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: 400,
            height: 400,
            bottom: "5%",
            right: "5%",
            background:
              "radial-gradient(circle, rgba(236,72,153,0.14) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute rounded-full blur-2xl"
          style={{
            width: 300,
            height: 300,
            top: "40%",
            left: "5%",
            background:
              "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Floating tech icon cards */}
      {floatingIcons.map(({ Icon, label, color, x, y: iconY, delay }, i) => (
        <motion.div
          key={label}
          data-ocid={`hero.floating_card.${i + 1}`}
          className="absolute hidden lg:flex"
          style={{ left: x, top: iconY }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 1.2 + delay,
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          >
            <GlassCard glow className="flex items-center gap-2.5 px-4 py-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${color}22`,
                  border: `1px solid ${color}44`,
                }}
              >
                <Icon size={16} style={{ color }} />
              </div>
              <span className="text-xs font-semibold text-white/80 whitespace-nowrap">
                {label}
              </span>
            </GlassCard>
          </motion.div>
        </motion.div>
      ))}

      {/* Main hero content — parallax wrapper */}
      <motion.div
        style={{ y: yParallax, opacity: opacityParallax }}
        className="relative z-10 w-full section-container text-center pt-24 pb-16"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <GlassCard className="px-4 py-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
              Available for Projects
            </span>
          </GlassCard>
        </motion.div>

        {/* Heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-3 mb-6"
        >
          <motion.h1
            variants={fadeInUp}
            className="text-[clamp(2.6rem,7vw,5.5rem)] font-black leading-[1.05] tracking-tight text-white"
          >
            Pioneering the Future
            <br />
            <span className="relative">
              of{" "}
              <GradientText className="font-black">
                Digital Innovation
              </GradientText>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-[clamp(1rem,2vw,1.25rem)] font-medium text-white/50 max-w-2xl mx-auto mt-4"
          >
            Expert solutions in{" "}
            <span className="inline-block min-w-[14ch] text-left">
              <TypingText />
            </span>
          </motion.p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-base md:text-lg text-white/40 max-w-xl mx-auto mb-10"
        >
          We build scalable, beautiful software that transforms your vision into
          a competitive advantage.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            type="button"
            data-ocid="hero.get_started_button"
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            whileHover={{
              scale: 1.04,
              boxShadow: "0 0 40px rgba(99,102,241,0.5)",
            }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-semibold text-white text-base overflow-hidden group cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: "0 0 24px rgba(99,102,241,0.35)",
            }}
          >
            <span className="relative z-10">Get Started</span>
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </motion.button>

          <motion.button
            type="button"
            data-ocid="hero.view_work_button"
            onClick={() =>
              document
                .querySelector("#portfolio")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-semibold text-white/80 text-base border border-white/20 hover:border-white/40 hover:text-white transition-colors duration-200 backdrop-blur-sm bg-white/5 cursor-pointer"
          >
            View Our Work
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          data-ocid="hero.stats_row"
          className="flex justify-center"
        >
          <GlassCard className="inline-flex flex-col sm:flex-row items-stretch justify-center overflow-hidden">
            {siteStats.map((stat, i) => (
              <div
                key={stat.label}
                data-ocid={`hero.stat.${i + 1}`}
                className={[
                  "flex flex-col items-center px-8 py-5",
                  i < siteStats.length - 1
                    ? "sm:border-r border-b sm:border-b-0 border-white/10"
                    : "",
                ].join(" ")}
              >
                <span
                  className="text-3xl md:text-4xl font-black leading-none mb-1"
                  style={{
                    background: "linear-gradient(135deg, #818cf8, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    duration={2200}
                  />
                </span>
                <span className="text-xs text-white/50 font-medium tracking-wide uppercase whitespace-nowrap">
                  {stat.label}
                </span>
              </div>
            ))}
          </GlassCard>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-white/30 tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
