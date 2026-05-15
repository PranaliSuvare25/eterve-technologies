import GradientText from "@/components/ui/GradientText";
import { services } from "@/constants/siteData";
import { fadeInUp, scaleIn, staggerContainer } from "@/utils/animations";
import {
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Cloud,
  Globe,
  Palette,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

const iconMap: Record<
  string,
  React.ComponentType<{
    size?: number;
    className?: string;
    style?: React.CSSProperties;
  }>
> = {
  Globe,
  Smartphone,
  Palette,
  Cloud,
  Brain,
  TrendingUp,
};

interface ServiceCardProps {
  service: (typeof services)[0];
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }

  const Icon = iconMap[service.icon] ?? Globe;

  return (
    <motion.div variants={scaleIn} custom={index} style={{ perspective: 1000 }}>
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full rounded-2xl cursor-pointer"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        data-ocid={`services.card.${index + 1}`}
      >
        {/* Animated card surface */}
        <div
          className="absolute inset-0 rounded-2xl transition-all duration-500"
          style={{
            border: isHovered
              ? `1px solid ${service.color}55`
              : "1px solid rgba(255,255,255,0.08)",
            background: isHovered
              ? `radial-gradient(ellipse at top left, ${service.color}14 0%, rgba(10,10,15,0.95) 65%)`
              : "rgba(255,255,255,0.03)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: isHovered
              ? `0 0 40px ${service.color}25, 0 20px 60px rgba(0,0,0,0.4)`
              : "0 8px 32px rgba(0,0,0,0.3)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 p-7 flex flex-col h-full">
          {/* Icon */}
          <motion.div
            className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
            animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
            style={{
              background: `${service.color}18`,
              border: `1px solid ${service.color}35`,
              boxShadow: isHovered ? `0 0 28px ${service.color}40` : "none",
            }}
          >
            <Icon
              size={24}
              style={{
                color: service.color,
                filter: isHovered
                  ? `drop-shadow(0 0 8px ${service.color})`
                  : "none",
              }}
              className="transition-all duration-300"
            />
          </motion.div>

          <h3 className="text-white font-bold text-xl mb-3">{service.title}</h3>
          <p className="text-white/55 text-sm leading-relaxed mb-5 flex-1">
            {service.description}
          </p>

          {/* Features */}
          <ul className="space-y-2 mb-5">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm">
                <CheckCircle2
                  size={14}
                  className="shrink-0 transition-colors duration-300"
                  style={{
                    color: isHovered ? service.color : "rgba(255,255,255,0.30)",
                  }}
                />
                <span className="text-white/65">{f}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <motion.div
            className="flex items-center gap-1.5 text-sm font-medium mt-auto transition-colors duration-300"
            animate={isHovered ? { x: 4 } : { x: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              color: isHovered ? service.color : "rgba(255,255,255,0.30)",
            }}
          >
            Explore Service
            <ArrowUpRight size={14} />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-purple-600/6 blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-indigo-600/6 blur-[120px]" />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            Our Services
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5"
          >
            What We Do <GradientText>Best</GradientText>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed"
          >
            From concept to production, we deliver end-to-end digital solutions
            that scale with your ambitions and outperform the competition.
          </motion.p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          data-ocid="services.list"
        >
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-white/45 text-sm mb-5">
            Not sure which service fits your needs?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white transition-all duration-300 hover:opacity-90 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: "0 0 30px rgba(99,102,241,0.35)",
            }}
            data-ocid="services.contact_cta"
          >
            Let's Talk About Your Project
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
