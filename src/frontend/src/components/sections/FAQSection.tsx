import GradientText from "@/components/ui/GradientText";
import { faqItems } from "@/constants/siteData";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";

const accentColors = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#6366f1",
  "#8b5cf6",
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0a0a0f 0%, #0d0d1a 100%)",
      }}
    >
      {/* Ambient glows */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-3xl opacity-[0.07]"
        style={{ background: "radial-gradient(ellipse, #8b5cf6, transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-72 h-72 rounded-full blur-3xl opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #ec4899, transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeInUp}
            className="text-sm font-semibold tracking-widest uppercase text-purple-400 mb-3"
          >
            FAQ
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white mb-5"
          >
            Frequently Asked <GradientText>Questions</GradientText>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            Everything you need to know before working with us. Still have
            questions? We&apos;re one message away.
          </motion.p>
        </motion.div>

        {/* Two-column grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            const accent = accentColors[i];

            return (
              <motion.div
                key={item.q}
                variants={fadeInUp}
                data-ocid={`faq.item.${i + 1}`}
              >
                <motion.div
                  className="relative rounded-2xl overflow-hidden group"
                  style={{
                    background: isOpen
                      ? "linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))"
                      : "rgba(255,255,255,0.03)",
                    border: isOpen
                      ? `1px solid ${accent}50`
                      : "1px solid rgba(255,255,255,0.08)",
                    boxShadow: isOpen ? `0 0 40px ${accent}20` : "none",
                    backdropFilter: "blur(12px)",
                    transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  whileHover={{
                    borderColor: isOpen
                      ? `${accent}70`
                      : "rgba(255,255,255,0.15)",
                  }}
                >
                  {/* Top accent line when open */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="absolute top-0 left-0 right-0 h-[2px] origin-left"
                        style={{
                          background: `linear-gradient(90deg, ${accent}, transparent)`,
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Question row */}
                  <button
                    type="button"
                    className="w-full flex items-center justify-between gap-4 p-6 cursor-pointer text-left"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {/* number badge */}
                      <span
                        className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          background: isOpen
                            ? `${accent}25`
                            : "rgba(255,255,255,0.06)",
                          color: isOpen ? accent : "rgba(255,255,255,0.4)",
                          border: `1px solid ${isOpen ? `${accent}40` : "rgba(255,255,255,0.1)"}`,
                          transition: "all 0.3s ease",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="text-[15px] font-semibold leading-snug"
                        style={{
                          color: isOpen ? "#ffffff" : "rgba(255,255,255,0.75)",
                          transition: "color 0.3s",
                        }}
                      >
                        {item.q}
                      </span>
                    </div>

                    {/* Arrow */}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                      style={{
                        background: isOpen
                          ? `${accent}20`
                          : "rgba(255,255,255,0.05)",
                        border: `1px solid ${isOpen ? `${accent}40` : "rgba(255,255,255,0.1)"}`,
                        transition: "background 0.3s, border-color 0.3s",
                      }}
                    >
                      <ChevronDown
                        className="w-4 h-4"
                        style={{
                          color: isOpen ? accent : "rgba(255,255,255,0.4)",
                          transition: "color 0.3s",
                        }}
                      />
                    </motion.div>
                  </button>

                  {/* Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div
                          className="px-6 pb-6 pt-0"
                          style={{ borderTop: `1px solid ${accent}20` }}
                        >
                          <p className="text-white/55 text-sm leading-relaxed pt-4">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA hint */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-white/40 text-sm">
            Still have questions?{" "}
            <a
              href="#contact"
              className="font-semibold transition-colors duration-200 hover:text-pink-400"
              style={{ color: "#8b5cf6" }}
              onMouseEnter={() => {}}
              onMouseLeave={() => {}}
              data-ocid="faq.contact_link"
            >
              Get in touch →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
