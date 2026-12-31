"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ArrowUpRight, CheckCircle2, Globe } from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem, UI_TEXT } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Web App",
  "Desktop & POS",
  "Mobile & Cloud",
];

export default function ProjectsSection() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].projects;
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visible =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs font-display tracking-[0.25em] uppercase text-sky-400 mb-2">
            {t.eyebrow}
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            {t.heading1} <span className="text-red-500">{t.heading2}</span>
          </h2>
          <p className="text-sm text-slate-400 mt-2">{t.subtitle}</p>
        </motion.div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                filter === cat
                  ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-[0_0_18px_rgba(14,165,233,0.5)]"
                  : "bg-[#071127]/70 border border-sky-400/25 text-slate-300 hover:border-sky-400/60"
              }`}
            >
              {cat === "All" ? t.all : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Real Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelected(project)}
              className="cyber-card rounded-3xl p-6 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-display tracking-wider uppercase bg-sky-500/15 border border-sky-400/35 text-sky-300">
                    {project.category}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:bg-red-500 group-hover:border-red-400 group-hover:text-white transition-all">
                    <ArrowUpRight className="w-4 h-4 rtl:-rotate-90" />
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-sky-300 transition-colors mb-2">
                  {project.title[lang]}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {project.summary[lang]}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs text-sky-300 mb-4">
                  <Globe className="w-3.5 h-3.5 text-red-400" />
                  <span>{project.badge[lang]}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-700/80 text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="cyber-card rounded-3xl max-w-xl w-full p-7 sm:p-8 relative"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-5 end-5 w-9 h-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="px-3 py-1 rounded-full text-[11px] font-display uppercase bg-red-500/15 border border-red-400/40 text-red-300">
                {selected.category} • {selected.badge[lang]}
              </span>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-4 mb-3">
                {selected.title[lang]}
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                {selected.description[lang]}
              </p>

              <div className="mb-5">
                <div className="text-xs font-display uppercase tracking-wider text-sky-400 mb-2.5">
                  {t.keyFeatures}
                </div>
                <ul className="space-y-2">
                  {selected.features[lang].map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {selected.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-400/30 text-xs text-sky-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-xs font-semibold text-white shadow-[0_0_20px_rgba(14,165,233,0.45)] hover:from-red-500 hover:to-orange-500 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                {t.visitLive}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
