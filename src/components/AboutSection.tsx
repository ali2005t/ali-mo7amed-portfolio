"use client";

import { motion } from "framer-motion";
import { Layers, Zap, MapPin, Code2 } from "lucide-react";
import { PROFILE, UI_TEXT } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useAliAge } from "@/hooks/useAliAge";

export default function AboutSection() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].about;
  const aliAge = useAliAge();

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12"
      >
        <div className="text-xs font-display tracking-[0.25em] uppercase text-sky-400 mb-2">
          {t.eyebrow}
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
          {t.heading1} <span className="text-red-500">{t.heading2}</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -50, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 cyber-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/40 text-red-300 text-xs font-medium mb-5">
              <Code2 className="w-3.5 h-3.5" />
              {t.badge}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug mb-4">
              {t.headline1}{" "}
              <span className="text-sky-400">{t.headlineBlue}</span>{" "}
              {t.headlineAnd}{" "}
              <span className="text-red-400">{t.headlineRed}</span>.
            </h3>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              {PROFILE.bio[lang]} {t.extraBio}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-sky-400/20 flex flex-wrap gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              <span>{t.bullet1}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-sky-400" />
              <span>{t.bullet2}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-400" />
              <span>{PROFILE.location[lang]}</span>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {t.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="cyber-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <span className="text-xs uppercase tracking-widest text-slate-400">
                {stat.label}
              </span>
              <div className="my-3 font-display font-black text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white to-sky-300">
                {i === 0 ? aliAge : stat.value}
              </div>
              <span className="text-xs text-sky-300/80">{stat.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
