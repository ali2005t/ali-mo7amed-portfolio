"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Code2,
  Cpu,
  GraduationCap,
  Mail,
  Menu,
  X,
  Languages,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { PROFILE, UI_TEXT } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { zoomToSection } from "@/utils/zoomToSection";

const NAV_IDS = [
  { id: "home", icon: Home },
  { id: "about", icon: User },
  { id: "projects", icon: Code2 },
  { id: "skills", icon: Cpu },
  { id: "experience", icon: GraduationCap },
  { id: "contact", icon: Mail },
] as const;

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const t = UI_TEXT[lang];
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActive(NAV_IDS[NAV_IDS.length - 1].id);
        return;
      }

      const sections = NAV_IDS.map((item) => document.getElementById(item.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.getBoundingClientRect().top <= 220) {
          setActive(NAV_IDS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActive(id);
    setMobileOpen(false);
    zoomToSection(id);
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#040711]/85 backdrop-blur-xl border-b border-sky-500/20 py-3"
          : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Personal Brand Logo: Ali Mohamed Ali */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("home");
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="relative w-11 h-11 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#0a1633] via-[#050914] to-[#1a070d] border border-sky-400/50 shadow-[0_0_22px_rgba(14,165,233,0.3)] group-hover:border-red-400/70 group-hover:shadow-[0_0_28px_rgba(239,68,68,0.45)] transition-all">
            <svg viewBox="0 0 64 44" className="w-8 h-6">
              {/* Custom AM Monogram: A in Electric Blue, M in Red */}
              <path
                d="M6 38 L18 6 L25 6 L35 38 L28 38 L25.5 30 L16 30 L13.5 38 Z M17.5 24 L24 24 L21 14 Z"
                fill="#38BDF8"
              />
              <path
                d="M32 38 L32 6 L40 6 L47 22 L54 6 L61 6 L61 38 L55 38 L55 18 L48.5 32 L45 32 L38.5 18 L38.5 38 Z"
                fill="#EF4444"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-sm sm:text-base tracking-wide text-white group-hover:text-sky-300 transition-colors">
              {PROFILE.shortName[lang]}
            </div>
            <div className="text-[10px] tracking-[0.14em] uppercase text-slate-400">
              {PROFILE.role[lang]}
            </div>
          </div>
        </a>

        {/* Center Floating Pill Navbar (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#071127]/75 backdrop-blur-xl border border-sky-400/30 shadow-[0_0_30px_rgba(14,165,233,0.18)]">
          {NAV_IDS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                  isActive ? "text-white" : "text-slate-300 hover:text-sky-300"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/80 to-blue-600/80 border border-sky-300/60 shadow-[0_0_20px_rgba(14,165,233,0.65)]"
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{t.nav[item.id]}</span>
              </button>
            );
          })}
          <Link
            href="/cv.pdf"
            download="Ali-Mohamed-Ali-CV.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-red-400/45 bg-red-500/10 text-xs font-semibold text-red-200 hover:bg-red-500/20 hover:text-white transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{lang === "en" ? "CV" : "السيرة الذاتية"}</span>
          </Link>
        </nav>

        {/* Right Controls: Language Switcher + Available Badge + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleLang}
            aria-label="Switch Language"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#071127]/85 border border-sky-400/40 text-xs font-semibold text-sky-200 hover:border-red-400/70 hover:text-white transition-all cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-sky-400" />
            <span>{lang === "en" ? "عربي" : "EN"}</span>
          </button>

          <button
            onClick={() => scrollTo("contact")}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#071127]/80 border border-sky-400/35 text-xs font-medium text-sky-200 hover:border-sky-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] transition-all cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{t.available}</span>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2.5 rounded-xl bg-[#071127]/80 border border-sky-400/35 text-slate-200 hover:text-sky-300 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="lg:hidden mx-4 mt-3 p-3 rounded-2xl cyber-card grid grid-cols-2 gap-2"
          >
            {NAV_IDS.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-sky-500/25 text-white border border-sky-400/50"
                      : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4 text-sky-400" />
                  {t.nav[item.id]}
                </button>
              );
            })}
            <Link
              href="/cv.pdf"
              download="Ali-Mohamed-Ali-CV.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-200 hover:bg-red-500/10 border border-red-400/25"
            >
              <FileText className="w-4 h-4 text-red-300" />
              {lang === "en" ? "CV" : "السيرة الذاتية"}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
