import GradientText from "@/components/ui/GradientText";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import { Mail } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { SiGithub, SiInstagram, SiX } from "react-icons/si";

const footerLinks = [
  {
    heading: "Services",
    links: [
      { label: "Web Development", href: "#services" },
      { label: "Mobile Development", href: "#services" },
      { label: "UI/UX Design", href: "#services" },
      { label: "Cloud Solutions", href: "#services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: "#" },
      { label: "Case Studies", href: "#portfolio" },
      { label: "FAQ", href: "#faq" },
      { label: "Documentation", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: SiGithub, href: "https://github.com/eterve", label: "GitHub" },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/company/eterve",
    label: "LinkedIn",
  },
  { icon: SiX, href: "https://twitter.com/etervetech", label: "X Twitter" },
  { icon: SiInstagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: "#0a0a0f",
        borderTop: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-32 -left-32 w-72 h-72 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          }}
          animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-20 right-1/4 w-96 h-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)",
          }}
          animate={{ x: [0, -30, 0], y: [0, -25, 0] }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-1/2 -right-20 w-64 h-64 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)",
          }}
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 4,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-10 mb-14">
          {/* Col 1: Brand + social */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            <motion.div variants={fadeInUp}>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-2 cursor-pointer"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-lg"
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  }}
                >
                  ET
                </div>
                <span className="font-black text-xl text-white tracking-tight">
                  Eterve
                </span>
              </button>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-white/40 text-sm leading-relaxed"
            >
              Building digital experiences that inspire and transform businesses
              worldwide.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 bg-white/5 text-white/50 transition-all duration-300 hover:border-white/20 hover:text-white hover:shadow-[0_0_16px_rgba(99,102,241,0.35)]"
                  data-ocid={`footer.social.${s.label.toLowerCase().replace(/\s+/g, "_")}`}
                >
                  <s.icon size={14} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Link groups */}
          {footerLinks.map((group) => (
            <motion.div
              key={group.heading}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.h4
                variants={fadeInUp}
                className="text-white font-bold text-xs mb-4 uppercase tracking-[0.15em]"
              >
                {group.heading}
              </motion.h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <motion.li key={link.label} variants={fadeInUp}>
                    <a
                      href={link.href}
                      className="text-white/40 text-sm hover:text-indigo-400 transition-colors duration-200 group flex items-center gap-1.5"
                    >
                      <span className="w-0 h-px bg-indigo-400 group-hover:w-3 transition-all duration-300 flex-shrink-0" />
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="rounded-2xl backdrop-blur-xl border border-white/10 bg-white/[0.03] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
            <div className="flex-shrink-0">
              <motion.h4
                variants={fadeInUp}
                className="text-white font-bold text-lg mb-1"
              >
                Stay <GradientText>Updated</GradientText>
              </motion.h4>
              <motion.p variants={fadeInUp} className="text-white/40 text-sm">
                Get the latest insights on tech trends and product updates.
              </motion.p>
            </div>

            <motion.form
              variants={fadeInUp}
              onSubmit={handleSubscribe}
              className="flex gap-3 w-full md:max-w-sm"
            >
              {subscribed ? (
                <div
                  className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm"
                  data-ocid="footer.newsletter.success_state"
                >
                  <Mail size={14} />
                  <span>You&apos;re subscribed!</span>
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500/60 transition-all duration-300 min-w-0"
                    data-ocid="footer.newsletter_input"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-shrink-0 px-5 py-3 rounded-xl text-white text-sm font-bold transition-all duration-300"
                    style={{
                      background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                      boxShadow: "0 0 20px rgba(99,102,241,0.35)",
                    }}
                    data-ocid="footer.newsletter_subscribe_button"
                  >
                    Subscribe
                  </motion.button>
                </>
              )}
            </motion.form>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-sm">
            &copy; {year} Eterve Technologies. All rights reserved.
          </p>
          <p className="text-white/30 text-sm flex items-center gap-1">
            Made with <span className="text-pink-500">&hearts;</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "eterve.tech")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
