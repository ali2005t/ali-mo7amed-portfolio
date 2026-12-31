"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ChevronRight,
  Code2,
  TrendingUp,
  Trophy,
  User,
  Send,
  Download,
} from "lucide-react";
import { HERO_SKILLS, PROFILE, UI_TEXT } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useAliAge } from "@/hooks/useAliAge";
import { zoomToSection } from "@/utils/zoomToSection";

const SOCIAL_LINKS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/201157890169",
    color: "hover:text-emerald-400",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89a11.82 11.82 0 0 0-3.48-8.43Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ABNIHeLwAn",
    color: "hover:text-blue-400",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/abnihelwan?evlk=ajM2czBnYmhmaGRs",
    color: "hover:text-pink-400",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ali-mohamed-113bb242b/",
    color: "hover:text-sky-400",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
];

export default function HeroSection() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const aliAge = useAliAge();

  const scrollTo = (id: string) => {
    zoomToSection(id);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-10 flex flex-col justify-between overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute inset-0 cyber-grid opacity-50" />
      <div className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-sky-600/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/4 -right-24 w-[480px] h-[480px] rounded-full bg-orange-500/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[620px] h-[220px] rounded-full bg-red-600/15 blur-[130px]" />

      {/* Main 3-Column Hero Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT COLUMN: Identity + About Me Card */}
          <motion.div
            initial={{ opacity: 0, x: -70, y: 15 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col gap-5"
          >
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm tracking-[0.18em] uppercase text-sky-300/90 mb-2">
                <span className="inline-flex gap-1">
                  <span className="w-1.5 h-3 bg-red-500 skew-x-[-18deg]" />
                  <span className="w-1.5 h-3 bg-red-500/80 skew-x-[-18deg]" />
                  <span className="w-1.5 h-3 bg-sky-400 skew-x-[-18deg]" />
                </span>
                {PROFILE.welcome[lang]}
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-black text-3xl sm:text-4xl xl:text-[46px] tracking-tight leading-[1.06] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-sky-300 drop-shadow-[0_0_24px_rgba(56,189,248,0.35)]"
              >
                {PROFILE.name[lang]}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-1 font-display font-black italic text-3xl sm:text-4xl text-red-500 drop-shadow-[0_0_18px_rgba(239,68,68,0.55)]"
              >
                {lang === "en" ? `${aliAge} SANA` : `${aliAge} سنة`}
              </motion.div>

              <div className="mt-3 inline-flex items-center px-4 py-1.5 rounded-full bg-sky-950/70 border border-sky-400/50 shadow-[0_0_20px_rgba(14,165,233,0.25)]">
                <span className="font-display text-xs sm:text-sm tracking-[0.16em] text-sky-200 font-semibold">
                  {PROFILE.role[lang]}
                </span>
              </div>

              <p className="mt-4 text-base sm:text-lg italic text-slate-300">
                {PROFILE.taglinePrefix[lang]}{" "}
                <button
                  onClick={() => scrollTo("projects")}
                  className="relative inline-block text-red-400 font-semibold hover:scale-110 transition-transform cursor-pointer"
                >
                  {PROFILE.taglineHighlight[lang]}
                  <svg
                    viewBox="0 0 120 12"
                    className="absolute -bottom-1.5 left-0 w-full h-2.5"
                    fill="none"
                  >
                    <motion.path
                      d="M2 9C35 2 85 2 118 7"
                      stroke="#EF4444"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.5 }}
                    />
                  </svg>
                </button>
              </p>
            </div>

            {/* About Me Cyber Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="cyber-card rounded-2xl p-5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-400">
                    <User className="w-4 h-4" />
                  </div>
                  <h2 className="font-display font-bold text-base text-white tracking-wide">
                    {t.hero.aboutTitle}
                  </h2>
                </div>
                <button
                  onClick={() => scrollTo("about")}
                  aria-label="Go to About"
                  className="w-7 h-7 rounded-full border border-sky-400/40 flex items-center justify-center text-sky-300 hover:bg-sky-500/20 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {PROFILE.bio[lang]}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#091533] border border-sky-400/40 text-xs font-semibold text-white hover:border-red-400/70 hover:shadow-[0_0_16px_rgba(239,68,68,0.35)] transition-all cursor-pointer"
                >
                  <span>{t.hero.learnMore}</span>
                  <span className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 text-white rtl:rotate-180" />
                  </span>
                </button>
                <a
                  href="/cv.pdf"
                  download="Ali-Mohamed-Ali-CV.pdf"
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-400/40 text-xs font-semibold text-red-100 hover:bg-red-500/20 hover:border-red-300/70 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === "en" ? "Download CV" : "تحميل السيرة الذاتية"}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* CENTER COLUMN: 3D Cyber Portal + User Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col items-center justify-center relative py-4"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-72 lg:h-72 xl:w-88 xl:h-88 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-sky-400/45 animate-spin-slow shadow-[0_0_45px_rgba(14,165,233,0.3)]" />
              <div className="absolute inset-3 rounded-full border-2 border-t-red-500 border-r-orange-400/80 border-b-sky-400/70 border-l-transparent animate-spin-reverse shadow-[0_0_35px_rgba(239,68,68,0.3)]" />
              <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-sky-500/25 via-transparent to-orange-500/25 blur-md" />

              <motion.div
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                onPointerMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  const x = ((event.clientX - bounds.left) / bounds.width) * 100;
                  const y = ((event.clientY - bounds.top) / bounds.height) * 100;
                  event.currentTarget.style.setProperty("--hologram-x", `${x}%`);
                  event.currentTarget.style.setProperty("--hologram-y", `${y}%`);
                }}
                onPointerDown={(event) => {
                  if (event.pointerType === "touch") {
                    event.currentTarget.dataset.touching = "true";
                  }
                }}
                onPointerUp={(event) => {
                  delete event.currentTarget.dataset.touching;
                }}
                onPointerCancel={(event) => {
                  delete event.currentTarget.dataset.touching;
                }}
                onPointerLeave={(event) => {
                  delete event.currentTarget.dataset.touching;
                }}
                className="hologram-portrait relative w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-sky-300/60 shadow-[0_0_50px_rgba(14,165,233,0.4)] bg-[#040711]"
              >
                <Image
                  src={PROFILE.photo}
                  alt={PROFILE.name[lang]}
                  fill
                  sizes="(max-width: 640px) 240px, 288px"
                  priority
                  className="hologram-portrait__image hologram-portrait__human object-cover object-top"
                />
                <Image
                  src="/images/android-hologram.png"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 240px, 288px"
                  aria-hidden="true"
                  className="hologram-portrait__image hologram-portrait__android object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#040711]/85 to-transparent" />
              </motion.div>

              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-2 top-1/4 px-2.5 py-1 rounded-full bg-[#071127]/90 border border-sky-400/50 text-[10px] font-display text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.4)]"
              >
                FULL STACK
              </motion.div>
              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-2 bottom-1/4 px-2.5 py-1 rounded-full bg-[#071127]/90 border border-red-500/50 text-[10px] font-display text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.4)]"
              >
                UI / UX
              </motion.div>
            </div>

            <div className="w-60 sm:w-72 h-5 -mt-3 rounded-full bg-gradient-to-r from-sky-500/10 via-sky-400/45 to-orange-500/20 border border-sky-400/50 blur-[1px] shadow-[0_0_30px_rgba(56,189,248,0.6)]" />
          </motion.div>

          {/* RIGHT COLUMN: Quote + 3 Stacked Cyber Cards */}
          <motion.div
            initial={{ opacity: 0, x: 70, y: -15 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col gap-4"
          >
            <div className="text-center lg:text-end text-xs sm:text-sm tracking-[0.2em] text-slate-300/90 font-medium">
              <span className="text-sky-400">“</span> {PROFILE.quote[lang]}{" "}
              <span className="text-red-400">”</span>
            </div>

            {/* Card 1: My Projects */}
            <motion.div
              whileHover={{ y: -4, scale: 1.015 }}
              className="cyber-card rounded-2xl p-4 flex items-center justify-between gap-4 overflow-hidden relative"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1">
                  <Code2 className="w-5 h-5 text-sky-400" />
                  <h3 className="font-display font-bold text-base text-white">
                    {t.hero.projectsTitle}
                  </h3>
                </div>
                <p className="text-xs text-slate-300 mb-3">
                  {t.hero.projectsDesc}
                </p>
                <button
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#091533] border border-sky-400/40 text-xs font-semibold text-white hover:border-red-400/70 transition-all cursor-pointer"
                >
                  <span>{t.hero.viewProjects}</span>
                  <span className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 rtl:rotate-180" />
                  </span>
                </button>
              </div>

              {/* Mini 3D Tilted Laptop Preview */}
              <div className="hidden sm:flex shrink-0 flex-col items-center" style={{ perspective: "600px" }}>
                <div
                  className="w-24 h-16 rounded-lg bg-gradient-to-br from-[#0c1d45] via-[#060d20] to-[#1a070d] border border-sky-400/60 shadow-[0_8px_22px_rgba(14,165,233,0.35)] p-1.5 flex flex-col justify-between"
                  style={{ transform: "rotateY(-18deg) rotateX(8deg)" }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    </div>
                    <span className="text-[7px] font-mono text-sky-300">LIVE</span>
                  </div>
                  <div className="text-center font-display font-black text-sm text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-red-400">
                    6+
                  </div>
                  <div className="h-1 w-full rounded-full bg-gradient-to-r from-sky-400 to-red-500 opacity-75" />
                </div>
                <div className="w-26 h-1.5 -mt-0.5 rounded-b-md bg-gradient-to-r from-slate-600 via-sky-400/60 to-slate-600" />
              </div>
            </motion.div>

            {/* Card 2: My Skills */}
            <motion.div
              whileHover={{ y: -4, scale: 1.015 }}
              className="cyber-card rounded-2xl p-4"
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-sky-400" />
                  <h3 className="font-display font-bold text-base text-white">
                    {t.hero.skillsTitle}
                  </h3>
                </div>
                <button
                  onClick={() => scrollTo("skills")}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#091533] border border-sky-400/40 text-[11px] font-semibold text-white hover:border-red-400/70 transition-all cursor-pointer"
                >
                  <span>{t.hero.viewSkills}</span>
                  <span className="w-3.5 h-3.5 rounded-full bg-red-500 flex items-center justify-center">
                    <ChevronRight className="w-2.5 h-2.5 rtl:rotate-180" />
                  </span>
                </button>
              </div>

              <div className="space-y-2.5 mt-2">
                {HERO_SKILLS.map((skill, idx) => (
                  <div key={skill.name} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <span dir="ltr" className="col-span-4 text-slate-200 font-semibold truncate text-start">
                      {skill.name}
                    </span>
                    <div className="col-span-6 h-2.5 rounded-full bg-slate-900/95 overflow-hidden border border-sky-400/30 p-[1px]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.3 + idx * 0.12 }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                      />
                    </div>
                    <span dir="ltr" className="col-span-2 text-end font-mono text-[11px] text-sky-300 font-bold">
                      {skill.level}%
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 3: Experience */}
            <motion.div
              whileHover={{ y: -4, scale: 1.015 }}
              className="cyber-card rounded-2xl p-4 flex items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Trophy className="w-5 h-5 text-sky-400" />
                  <h3 className="font-display font-bold text-base text-white">
                    {t.hero.expTitle}
                  </h3>
                </div>
                <p className="text-xs text-slate-300 mb-3">
                  {t.hero.expDesc}
                </p>
                <button
                  onClick={() => scrollTo("experience")}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#091533] border border-sky-400/40 text-xs font-semibold text-white hover:border-red-400/70 transition-all cursor-pointer"
                >
                  <span>{t.hero.viewExp}</span>
                  <span className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center">
                    <ChevronRight className="w-3 h-3 rtl:rotate-180" />
                  </span>
                </button>
              </div>
              <div className="hidden sm:flex relative w-16 h-16 shrink-0 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-dashed border-sky-400/50 animate-spin-slow" />
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500/20 to-amber-500/15 border border-sky-400/50 flex items-center justify-center text-amber-300 shadow-[0_0_22px_rgba(56,189,248,0.35)]">
                  <Trophy className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hero Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 mt-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="cyber-card w-full sm:w-auto max-w-full rounded-2xl sm:rounded-full px-4 sm:px-5 py-3 sm:py-2.5 flex flex-wrap justify-center sm:justify-start items-center gap-3 sm:gap-4">
          <button
            onClick={() => scrollTo("contact")}
            className="flex items-center gap-2.5 text-start group cursor-pointer"
          >
            <span className="w-9 h-9 rounded-full bg-sky-500/20 border border-sky-400/50 flex items-center justify-center text-sky-300 group-hover:bg-sky-500/35 transition-colors">
              <Send className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-display font-bold text-white">
                {t.hero.contactMe}
              </div>
              <div className="text-[11px] text-slate-400">
                {t.hero.letsWork}
              </div>
            </div>
          </button>

          <div className="hidden sm:block h-7 w-px bg-sky-400/25" />

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ svg, color, label, href }) => {
              const isExternal = href.startsWith("http");
              return (
              <a
                key={label}
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={label}
                className={`w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 ${color} hover:border-sky-400/50 hover:scale-110 transition-all`}
              >
                {svg}
              </a>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => scrollTo("about")}
          className="hidden md:flex flex-col items-center gap-1 text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
        >
          <div className="w-5 h-8 rounded-full border-2 border-sky-400/60 flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-1.5 rounded-full bg-sky-400"
            />
          </div>
          <span className="text-[10px] tracking-widest uppercase">
            {t.hero.scrollDown}
          </span>
        </button>

        <div className="flex flex-col items-end">
          <span className="font-signature text-3xl sm:text-4xl text-white/95 -rotate-2">
            Ali Mohamed Ali
          </span>
          <div className="w-40 h-1 rounded-full bg-gradient-to-r from-red-500 to-orange-400 -mt-1 shadow-[0_0_12px_rgba(239,68,68,0.7)]" />
        </div>
      </div>

      {/* Live Kinetic Tech Marquee */}
      <div className="relative z-10 mt-8 border-y border-sky-500/20 bg-[#040917]/80 backdrop-blur-md py-3 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-8 whitespace-nowrap w-max"
        >
          {[
            "C# & .NET",
            "NEXT.JS 16",
            "REACT",
            "TYPESCRIPT",
            "FIREBASE",
            "ELECTRON POS",
            "FLUTTER",
            "TAILWIND CSS",
            "UI / UX DESIGN",
            "C# & .NET",
            "NEXT.JS 16",
            "REACT",
            "TYPESCRIPT",
            "FIREBASE",
            "ELECTRON POS",
            "FLUTTER",
            "TAILWIND CSS",
            "UI / UX DESIGN",
          ].map((tech, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 font-display text-xs tracking-[0.22em] text-sky-300/90"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
