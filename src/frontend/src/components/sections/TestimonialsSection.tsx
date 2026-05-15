import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import { testimonials } from "@/constants/siteData";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const AVATAR_COLORS = [
  {
    bg: "rgba(99,102,241,0.25)",
    border: "rgba(99,102,241,0.5)",
    text: "#a5b4fc",
  },
  {
    bg: "rgba(139,92,246,0.25)",
    border: "rgba(139,92,246,0.5)",
    text: "#c4b5fd",
  },
  {
    bg: "rgba(236,72,153,0.25)",
    border: "rgba(236,72,153,0.5)",
    text: "#f9a8d4",
  },
  {
    bg: "rgba(6,182,212,0.25)",
    border: "rgba(6,182,212,0.5)",
    text: "#67e8f9",
  },
  {
    bg: "rgba(16,185,129,0.25)",
    border: "rgba(16,185,129,0.5)",
    text: "#6ee7b7",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {(["s1", "s2", "s3", "s4", "s5"] as const).map((k, i) => (
        <Star
          key={k}
          size={14}
          className={
            i < rating ? "fill-amber-400 text-amber-400" : "text-white/20"
          }
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = testimonials.length;

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setActive(index);
  }, []);

  const prev = useCallback(() => {
    goTo((active - 1 + total) % total, -1);
  }, [active, total, goTo]);

  const next = useCallback(() => {
    goTo((active + 1) % total, 1);
  }, [active, total, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const current = testimonials[active];
  const colors = AVATAR_COLORS[active % AVATAR_COLORS.length];

  const slideVariants = {
    enter: (d: number) => ({
      opacity: 0,
      x: d * 60,
      scale: 0.97,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
    exit: (d: number) => ({
      opacity: 0,
      x: d * -60,
      scale: 0.97,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <section
      id="testimonials"
      className="relative py-28 overflow-hidden"
      style={{ background: "#0d0d1a" }}
    >
      {/* Ambient glows */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(99,102,241,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(236,72,153,0.07) 0%, transparent 70%)",
        }}
      />
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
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
                color: "#ec4899",
                borderColor: "rgba(236,72,153,0.3)",
                background: "rgba(236,72,153,0.08)",
              }}
            >
              Client Stories
            </span>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white mb-5"
          >
            What Our <GradientText>Clients Say</GradientText>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            Trusted by product teams at industry-leading companies worldwide.
          </motion.p>
        </motion.div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <GlassCard glow className="p-8 md:p-12 relative">
                {/* Decorative quote */}
                <div className="absolute top-6 right-8 opacity-[0.06]">
                  <Quote
                    size={80}
                    className="text-indigo-400 fill-indigo-400"
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Avatar + meta */}
                  <div className="flex-shrink-0 text-center md:text-left">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto md:mx-0 mb-4"
                      style={{
                        background: colors.bg,
                        border: `2px solid ${colors.border}`,
                        color: colors.text,
                        boxShadow: `0 0 30px ${colors.border}`,
                      }}
                    >
                      {getInitials(current.name)}
                    </div>
                    <StarRating rating={current.rating} />
                    <div className="mt-3">
                      <p className="font-bold text-white text-sm">
                        {current.name}
                      </p>
                      <p className="text-white/50 text-xs mt-0.5">
                        {current.role} · {current.company}
                      </p>
                    </div>
                  </div>

                  {/* Quote text */}
                  <div className="flex-1">
                    <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light">
                      <span className="text-indigo-400 font-bold text-3xl leading-none mr-1">
                        &ldquo;
                      </span>
                      {current.text}
                      <span className="text-indigo-400 font-bold text-3xl leading-none ml-1">
                        &rdquo;
                      </span>
                    </p>
                  </div>
                </div>

                {/* Bottom gradient line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[1px] rounded-b-2xl"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(99,102,241,0.5), rgba(236,72,153,0.5), transparent)",
                  }}
                />
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <motion.button
            type="button"
            data-ocid="testimonials.prev_button"
            onClick={prev}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} className="text-white/70" />
          </motion.button>

          {/* Dot indicators */}
          <div
            className="flex gap-2.5 items-center"
            data-ocid="testimonials.nav_dots"
          >
            {testimonials.map((t, i) => (
              <button
                type="button"
                key={t.id}
                data-ocid={`testimonials.dot.${i + 1}`}
                onClick={() => goTo(i, i > active ? 1 : -1)}
                aria-label={`Go to testimonial ${i + 1}`}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === active ? "28px" : "8px",
                  height: "8px",
                  background:
                    i === active
                      ? "linear-gradient(90deg, #6366f1, #ec4899)"
                      : "rgba(255,255,255,0.15)",
                }}
              />
            ))}
          </div>

          <motion.button
            type="button"
            data-ocid="testimonials.next_button"
            onClick={next}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} className="text-white/70" />
          </motion.button>
        </div>

        {/* Mini avatar strip */}
        <motion.div
          className="grid grid-cols-5 gap-3 mt-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {testimonials.map((t, i) => {
            const tc = AVATAR_COLORS[i % AVATAR_COLORS.length];
            return (
              <motion.button
                type="button"
                key={t.id}
                data-ocid={`testimonials.mini_card.${i + 1}`}
                variants={fadeInUp}
                onClick={() => goTo(i, i > active ? 1 : -1)}
                className={`relative p-3 rounded-xl text-center transition-all duration-300 ${
                  i === active ? "scale-105" : "opacity-50 hover:opacity-80"
                }`}
                style={{
                  background: i === active ? tc.bg : "rgba(255,255,255,0.02)",
                  border: `1px solid ${
                    i === active ? tc.border : "rgba(255,255,255,0.05)"
                  }`,
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold mx-auto mb-1"
                  style={{ background: tc.bg, color: tc.text }}
                >
                  {getInitials(t.name)}
                </div>
                <p className="text-white/60 text-[10px] leading-tight truncate">
                  {t.name.split(" ")[0]}
                </p>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
