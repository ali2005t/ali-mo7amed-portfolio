"use client";

import { motion } from "framer-motion";
import { ALL_SKILLS, EXPERIENCES, UI_TEXT } from "@/data/portfolio";
import { CheckCircle2, Briefcase, Code2, Server, Smartphone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const SKILL_GROUPS = [
  {
    id: "frontend",
    icon: Code2,
    title: { en: "Frontend & UI", ar: "الواجهات والتصميم" },
    accent: "sky",
    names: ["React / Next.js", "Tailwind CSS", "TypeScript"],
  },
  {
    id: "backend",
    icon: Server,
    title: { en: "Backend & Desktop", ar: "الباك إند والديسكتوب" },
    accent: "red",
    names: ["C#", ".NET", "Electron / Node.js"],
  },
  {
    id: "cloud",
    icon: Smartphone,
    title: { en: "Mobile & Cloud", ar: "الموبايل والسحابة" },
    accent: "sky",
    names: ["Firebase", "Flutter / Firestore"],
  },
];

export default function SkillsExperienceSection() {
  const { lang } = useLanguage();
  const tSkills = UI_TEXT[lang].skills;
  const tExp = UI_TEXT[lang].experience;

  return (
    <section className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-24">
      {/* SKILLS — GROUPED BY DISCIPLINE */}
      <div id="skills" className="scroll-mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="text-xs font-display tracking-[0.25em] uppercase text-sky-400 mb-2">
            {tSkills.eyebrow}
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            {tSkills.heading1} <span className="text-red-500">{tSkills.heading2}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, gIdx) => {
            const Icon = group.icon;
            const isRed = group.accent === "red";
            const items = ALL_SKILLS.filter((s) => group.names.includes(s.name));

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: gIdx * 0.1 }}
                className="cyber-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-sky-400/20">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                        isRed
                          ? "bg-red-500/15 border-red-500/40 text-red-400"
                          : "bg-sky-500/15 border-sky-400/40 text-sky-400"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">
                        {group.title[lang]}
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        {items.length}{" "}
                        {lang === "en" ? "Core Technologies" : "تقنيات أساسية"}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {items.map((skill, idx) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <span dir="ltr" className="font-semibold text-slate-100">
                            {skill.name}
                          </span>
                          <span
                            dir="ltr"
                            className={`font-mono text-xs font-bold ${
                              isRed ? "text-red-300" : "text-sky-300"
                            }`}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-slate-900/95 overflow-hidden border border-sky-500/20 p-[1px]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.15 + idx * 0.1 }}
                            className={`h-full rounded-full ${
                              isRed
                                ? "bg-gradient-to-r from-red-500 to-orange-400 shadow-[0_0_12px_rgba(239,68,68,0.6)]"
                                : "bg-gradient-to-r from-sky-400 to-blue-500 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* EXPERIENCE */}
      <div id="experience" className="scroll-mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="text-xs font-display tracking-[0.25em] uppercase text-sky-400 mb-2">
            {tExp.eyebrow}
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            {tExp.heading1} <span className="text-red-500">{tExp.heading2}</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.role.en}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="cyber-card rounded-3xl p-6 sm:p-8 relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-400">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                      {exp.role[lang]}
                    </h3>
                    <div className="text-xs text-red-400 font-medium">
                      {exp.company[lang]}
                    </div>
                  </div>
                </div>
                <span className="self-start sm:self-center px-3 py-1 rounded-full bg-white/5 border border-sky-400/30 text-xs font-mono text-sky-200">
                  {exp.period[lang]}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {exp.description[lang]}
              </p>

              <div className="flex flex-wrap gap-3">
                {exp.highlights[lang].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-200 bg-slate-900/70 border border-slate-700/80 px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
