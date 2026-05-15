import GradientText from "@/components/ui/GradientText";
import { portfolio } from "@/constants/siteData";
import { fadeInUp, scaleIn, staggerContainer } from "@/utils/animations";
import { ArrowUpRight, Layers } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const FILTERS = ["All", "Web", "Mobile", "Cloud", "AI"] as const;
type Filter = (typeof FILTERS)[number];

const categoryColors: Record<string, string> = {
  Web: "#6366f1",
  Mobile: "#8b5cf6",
  Cloud: "#06b6d4",
  AI: "#10b981",
};

function ProjectCard({
  project,
  index,
}: { project: (typeof portfolio)[number]; index: number }) {
  const accentColor = categoryColors[project.category] ?? "#6366f1";

  return (
    <motion.div
      layout
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.25 } }}
      transition={{ delay: index * 0.07 }}
      className="group relative rounded-2xl overflow-hidden border border-white/10
        bg-white/[0.04] backdrop-blur-xl
        hover:border-white/20 hover:shadow-[0_0_50px_rgba(99,102,241,0.2)]
        transition-all duration-400 cursor-pointer flex flex-col"
      data-ocid={`portfolio.item.${index + 1}`}
    >
      {/* Gradient bar top */}
      <div
        className={`h-1.5 w-full bg-gradient-to-r ${project.gradient} opacity-90`}
      />

      {/* Visual area */}
      <div
        className="relative h-44 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${accentColor}18, ${accentColor}05)`,
        }}
      >
        {/* Decorative mesh */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, ${accentColor} 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, ${accentColor} 0%, transparent 50%)`,
          }}
        />
        {/* Large icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Layers size={64} style={{ color: accentColor, opacity: 0.2 }} />
        </div>
        {/* Hover overlay zoom */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-100 group-hover:scale-110 transition-transform"
          style={{
            background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}10)`,
          }}
        />
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full border"
            style={{
              color: accentColor,
              borderColor: `${accentColor}50`,
              background: `${accentColor}15`,
            }}
          >
            {project.category}
          </span>
        </div>
        {/* Outcome chip */}
        <div className="absolute bottom-3 right-3">
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full text-white/90"
            style={{
              background: `${accentColor}35`,
              backdropFilter: "blur(8px)",
            }}
          >
            {project.outcome}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-lg text-white leading-tight group-hover:text-indigo-300 transition-colors">
            {project.title}
          </h3>
          <ArrowUpRight
            size={18}
            className="shrink-0 text-white/30 group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all mt-0.5"
          />
        </div>
        <p className="text-white/55 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>
        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full
                bg-white/[0.06] text-white/60 border border-white/10"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filtered =
    activeFilter === "All"
      ? portfolio
      : portfolio.filter((p) => p.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "#0a0a0f" }}
      data-ocid="portfolio.section"
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 right-1/3 w-[500px] h-[500px] rounded-full
          bg-purple-900/20 blur-[140px]"
        />
        <div
          className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full
          bg-indigo-900/20 blur-[120px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeInUp}
            className="text-xs font-bold uppercase tracking-[0.3em] text-indigo-400 mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Our Featured{" "}
            <GradientText className="font-black">Work</GradientText>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-white/50 text-lg max-w-xl mx-auto"
          >
            Real products. Real outcomes. A track record you can trust.
          </motion.p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-glow"
                  : "bg-white/[0.04] border border-white/10 text-white/60 hover:border-white/25 hover:text-white"
              }`}
              data-ocid={`portfolio.filter.${filter.toLowerCase()}`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state (guard) */}
        {filtered.length === 0 && (
          <div
            className="text-center py-20 text-white/40"
            data-ocid="portfolio.empty_state"
          >
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
