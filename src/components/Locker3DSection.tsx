"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Trophy,
  Clock,
  Share2,
  Shield,
  X,
  ZoomIn,
  DoorOpen,
  DoorClosed,
  MapPin,
  FolderOpen,
  Calendar,
  Camera,
  Compass,
  Code2,
  Globe,
  Crown,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PhotoFile {
  name: string;
  url: string;
}

interface MapPinItem {
  id: string;
  x: string;
  y: string;
  title: { en: string; ar: string };
  role: { en: string; ar: string };
  story: { en: string; ar: string };
  projects: string[];
  color: "sky" | "red";
}

const MAP_PINS: MapPinItem[] = [
  {
    id: "helwan-hub",
    x: "38%",
    y: "64%",
    title: { en: "Helwan • Gym to Work Hub", ar: "حلوان • مركز التطوير والعمل" },
    role: { en: "Main Dev & POS Lab", ar: "مقر التطوير الرئيسي" },
    story: {
      en: "From Helwan, balancing Gym-to-Work discipline with full-stack engineering. Built retail & maintenance center systems running daily.",
      ar: "من حلوان، بجمع بين التزام الجيم والشغل في تطوير الأنظمة البرمجية، وإطلاق برامج الكاشير ومراكز الصيانة.",
    },
    projects: ["ASAS Market POS v3.0", "ASAS Service v1.0.3"],
    color: "sky",
  },
  {
    id: "cairo-enterprise",
    x: "48%",
    y: "34%",
    title: { en: "Cairo • Legal & Medical Systems", ar: "القاهرة • أنظمة المحاماة والصيدليات" },
    role: { en: "Enterprise Deployments", ar: "مشاريع الشركات والمكاتب" },
    story: {
      en: "Serving law firms and pharmacies across Cairo with cloud-synced and offline-ready management platforms.",
      ar: "أنظمة رقمية متكاملة لمكاتب المحاماة والصيدليات ومستودعات الأدوية في القاهرة.",
    },
    projects: ["ASAS Law Pro v2.2", "Pharmacy Pro v1.5"],
    color: "red",
  },
  {
    id: "eljoker-web",
    x: "72%",
    y: "42%",
    title: { en: "ElJoker Print • Live Web", ar: "الجوكر برنت • موقع تجاري لايف" },
    role: { en: "Production E-Catalog", ar: "aljokerprint.online" },
    story: {
      en: "Commercial web platform for custom honor shields, stamps, and industrial safety vests with instant quote requests.",
      ar: "منصة الجوكر برنت لعرض وطلب دروع التكريم، الأختام، وفيستات الأمن الصناعي.",
    },
    projects: ["ElJoker Print (eljokerprint.online)"],
    color: "red",
  },
  {
    id: "cloud-resto",
    x: "65%",
    y: "72%",
    title: { en: "Hospitality & Cloud POS", ar: "شبكة المطاعم والكافيهات" },
    role: { en: "Realtime Firebase Systems", ar: "أنظمة سحابية لحظية" },
    story: {
      en: "Interactive hall/table floor plans, smart Kitchen Display Systems (KDS), and delivery tracking.",
      ar: "إدارة المطاعم والكافيهات بتخطيط الطاولات، شاشة المطبخ الذكية، وتتبع التوصيل.",
    },
    projects: ["Resto & Cafe POS v2.1"],
    color: "sky",
  },
];

type ModalKind = "trophy" | "photos" | "map" | "charisma" | "schedule" | "social" | null;

interface FolderItemConfig {
  id: Exclude<ModalKind, null>;
  label: string;
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  action: { en: string; ar: string };
  theme: "red" | "sky";
  icon: typeof Trophy;
  peekingText: [string, string, string];
  hasPhoto?: boolean;
}

function Folder3DCard({
  item,
  lang,
  onClick,
  photoCount,
  previewPhotos,
  isOpen,
  index = 0,
}: {
  item: FolderItemConfig;
  lang: "en" | "ar";
  onClick: () => void;
  photoCount?: number;
  previewPhotos?: PhotoFile[];
  isOpen: boolean;
  index?: number;
}) {
  const Icon = item.icon;
  const isRed = item.theme === "red";
  const entryPose = [
    { x: -90, y: 0, rotateX: 0, rotateY: -28 },
    { x: 0, y: -72, rotateX: 24, rotateY: 0 },
    { x: 90, y: 0, rotateX: 0, rotateY: 28 },
    { x: 0, y: 72, rotateX: -24, rotateY: 0 },
  ][index % 4];

  return (
    <motion.button
      initial={{ opacity: 0, ...entryPose, scale: 0.72 }}
      animate={
        isOpen
          ? { opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0, rotateY: 0 }
          : { opacity: 0, ...entryPose, scale: 0.72 }
      }
      transition={{
        type: "spring",
        stiffness: 170,
        damping: 18,
        delay: isOpen ? 0.12 + index * 0.12 : 0,
      }}
      whileHover={isOpen ? { y: -8, scale: 1.05 } : undefined}
      disabled={!isOpen}
      onClick={onClick}
      className={`p-4 flex flex-col items-center text-center group bg-transparent border-0 ${
        isOpen ? "cursor-pointer" : "pointer-events-none"
      }`}
      style={{ perspective: "900px" }}
    >
      <div className="relative w-32 h-32 mb-2 flex items-end justify-center pb-3">
        <div
          className={`absolute inset-3 rounded-full blur-2xl transition-colors ${
            isRed
              ? "bg-red-500/25 group-hover:bg-red-400/40"
              : "bg-sky-500/25 group-hover:bg-sky-400/40"
          }`}
        />

        <div className="relative w-28 h-20" style={{ transformStyle: "preserve-3d" }}>
          {/* Back Folder Tab + Plate */}
          <div
            className={`absolute -top-3 left-0 w-12 h-4 rounded-t-lg border-t border-x ${
              isRed
                ? "bg-gradient-to-r from-red-600 to-rose-700 border-red-300/50"
                : "bg-gradient-to-r from-sky-600 to-blue-700 border-sky-300/50"
            }`}
          />
          <div
            className={`absolute inset-0 rounded-xl border shadow-lg ${
              isRed
                ? "bg-gradient-to-b from-red-800 to-red-950 border-red-400/50"
                : "bg-gradient-to-b from-blue-700 to-blue-950 border-sky-400/50"
            }`}
          />

          {/* Peeking Card 1 (Left) */}
          <div className="absolute -top-2 left-2.5 w-12 h-14 rounded-lg bg-slate-900 border border-white/50 -rotate-12 group-hover:-translate-y-6 group-hover:-translate-x-2 group-hover:-rotate-18 transition-all duration-300 shadow-md overflow-hidden flex items-start justify-center pt-2">
            {item.id === "social" ? (
              <span className="w-6 h-6 rounded-md bg-[#1877F2] flex items-center justify-center text-white shadow">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
                </svg>
              </span>
            ) : item.id === "trophy" ? (
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <circle cx="12" cy="12" r="10" fill="#fff" stroke="#111" strokeWidth="1.5" />
                  <polygon points="12,7 15,10 14,14 10,14 9,10" fill="#111" />
                </svg>
              </span>
            ) : item.id === "photos" ? (
              previewPhotos && previewPhotos[1] ? (
                <Image
                  src={previewPhotos[1].url}
                  alt="Memory 2"
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              ) : (
                <span className="w-6 h-6 rounded-md bg-sky-500/25 border border-sky-400/50 flex items-center justify-center text-sky-300">
                  <Camera className="w-3.5 h-3.5" />
                </span>
              )
            ) : item.id === "map" ? (
              <span className="w-6 h-6 rounded-full bg-sky-500/25 border border-sky-400/50 flex items-center justify-center text-sky-300">
                <Compass className="w-3.5 h-3.5" />
              </span>
            ) : item.id === "charisma" ? (
              <span className="w-6 h-6 rounded-full bg-black border-2 border-slate-500 shadow-inner" />
            ) : (
              <span className="w-6 h-6 rounded-md bg-sky-500/25 border border-sky-400/50 flex items-center justify-center text-sky-300">
                <Code2 className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          {/* Peeking Card 2 (Center) */}
          <div className="absolute -top-3 left-8 w-13 h-15 rounded-lg border-2 border-white/75 rotate-3 group-hover:-translate-y-5 group-hover:scale-105 transition-transform duration-300 shadow-xl overflow-hidden bg-[#040a18] flex items-center justify-center">
            {item.hasPhoto ? (
              <Image
                src="/photos/portrait-studio.jpeg"
                alt="Memory preview"
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            ) : item.id === "social" ? (
              <span className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2.2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
            ) : item.id === "trophy" ? (
              <Image
                src="/images/ali-ahly.jpg"
                alt="Ali Al Ahly"
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            ) : item.id === "map" ? (
              <div className="w-full h-full cyber-grid bg-[#041129] flex items-center justify-center">
                <MapPin className="w-6 h-6 text-red-400 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
              </div>
            ) : item.id === "charisma" ? (
              <div className="w-full h-full bg-gradient-to-b from-sky-900 to-black flex items-center justify-center">
                <Crown className="w-6 h-6 text-sky-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
              </div>
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-blue-900 to-black flex flex-col items-center justify-center">
                <Clock className="w-5 h-5 text-sky-300" />
                <span className="text-[7px] font-mono text-sky-200 mt-0.5">24H</span>
              </div>
            )}
          </div>

          {/* Peeking Card 3 (Right) */}
          <div className="absolute -top-1 right-2 w-11 h-13 rounded-lg bg-slate-900 border border-white/50 rotate-12 group-hover:-translate-y-5 group-hover:translate-x-2 group-hover:rotate-18 transition-all duration-300 shadow-md overflow-hidden flex items-start justify-center pt-2">
            {item.id === "social" ? (
              <span className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89a11.82 11.82 0 0 0-3.48-8.43Z" />
                </svg>
              </span>
            ) : item.id === "trophy" ? (
              <span className="w-6 h-6 rounded-md bg-gradient-to-b from-red-600 to-red-800 border border-amber-300/60 flex items-center justify-center text-[9px] font-display font-black text-white shadow">
                10
              </span>
            ) : item.id === "photos" ? (
              previewPhotos && previewPhotos[2] ? (
                <Image
                  src={previewPhotos[2].url}
                  alt="Memory 3"
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              ) : (
                <span className="w-6 h-6 rounded-md bg-blue-500/25 border border-sky-400/50 flex items-center justify-center text-sky-200 text-[9px] font-bold">
                  +{Math.max(1, (photoCount ?? 2) - 1)}
                </span>
              )
            ) : item.id === "map" ? (
              <span className="w-6 h-6 rounded-full bg-blue-500/25 border border-sky-400/50 flex items-center justify-center text-sky-300">
                <Globe className="w-3.5 h-3.5" />
              </span>
            ) : item.id === "charisma" ? (
              <span className="w-6 h-6 rounded-full bg-sky-500 border-2 border-white shadow-[0_0_12px_#0ea5e9]" />
            ) : (
              <span className="w-6 h-6 rounded-md bg-sky-500/25 border border-sky-400/50 flex items-center justify-center text-sky-300">
                <Calendar className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          {/* Front Translucent 3D Glass Flap */}
          <div
            className={`absolute inset-x-0 bottom-0 h-16 rounded-xl backdrop-blur-md border-t-2 border-white/60 flex items-center justify-between px-3 group-hover:[transform:rotateX(-24deg)] transition-transform duration-300 ${
              isRed
                ? "bg-gradient-to-br from-red-500/80 via-rose-600/75 to-red-900/85 shadow-[0_-4px_15px_rgba(239,68,68,0.4)]"
                : "bg-gradient-to-br from-sky-400/80 via-sky-500/70 to-blue-700/85 shadow-[0_-4px_15px_rgba(14,165,233,0.4)]"
            }`}
            style={{ transformOrigin: "bottom center" }}
          >
            <span className="text-[9px] font-display font-bold tracking-widest text-white/95 uppercase">
              {item.label}
            </span>
            <span className="w-2 h-2 rounded-full bg-white/85" />
          </div>
        </div>

        {/* Shelf Contact Shadow */}
        <div
          className={`absolute bottom-1 w-24 h-2.5 rounded-full blur-sm ${
            isRed ? "bg-red-500/40" : "bg-sky-500/40"
          }`}
        />
      </div>

      <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
        <Icon className={`w-4 h-4 ${isRed ? "text-red-400" : "text-sky-400"}`} />
        {item.title[lang]}
      </h3>
      <p className="text-xs text-slate-300 mt-1">{item.subtitle[lang]}</p>
      <span
        className={`mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold ${
          isRed ? "text-red-300" : "text-sky-300"
        }`}
      >
        <ZoomIn className="w-3.5 h-3.5" />
        {item.action[lang]}
      </span>
    </motion.button>
  );
}

type PhotoCategory = "all" | "portraits" | "moments" | "creative";

function classifyPhoto(name: string): Exclude<PhotoCategory, "all"> {
  const lower = name.toLowerCase();
  if (lower.startsWith("creative-") || lower.includes("chasing ai") || lower.includes("chatgpt")) {
    return "creative";
  }
  if (lower.startsWith("moment-") || lower.includes("whatsapp")) {
    return "moments";
  }
  return "portraits";
}

const PHOTO_CAT_LABELS: Record<PhotoCategory, { en: string; ar: string }> = {
  all: { en: "All Memories", ar: "كل الصور" },
  portraits: { en: "Portraits & Studio", ar: "بورتريه واستوديو" },
  moments: { en: "Moments & Life", ar: "لحظات ويوميات" },
  creative: { en: "Creative Art", ar: "تصميم وإبداع" },
};

export default function Locker3DSection() {
  const { lang } = useLanguage();
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [photos, setPhotos] = useState<PhotoFile[]>([]);
  const [photoFilter, setPhotoFilter] = useState<PhotoCategory>("all");
  const [selectedPinId, setSelectedPinId] = useState<string>(MAP_PINS[0].id);
  const selectedPin = MAP_PINS.find((p) => p.id === selectedPinId) ?? MAP_PINS[0];
  const [zoomedPhoto, setZoomedPhoto] = useState<PhotoFile | null>(null);

  useEffect(() => {
    fetch("/api/photos")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.photos)) setPhotos(data.photos);
      })
      .catch(() => {});
  }, [activeModal]);

  const topFolders: FolderItemConfig[] = [
    {
      id: "trophy",
      label: "AL AHLY",
      title: { en: "Al Ahly Trophy", ar: "كأس الأهلي" },
      subtitle: {
        en: "Red Eagle pride & championship mindset",
        ar: "فخر الأهلاوية وعقلية البطولات",
      },
      action: { en: "Open Trophy Folder", ar: "افتح ملف البطولات" },
      theme: "red",
      icon: Shield,
      peekingText: ["1907", "CUP", "#1"],
    },
    {
      id: "photos",
      label: "MEMORIES",
      title: { en: "Photos & Memories", ar: "ملف الصور والذكريات" },
      subtitle: {
        en: `${photos.length} photo(s) in public/photos`,
        ar: `${photos.length} صورة محفوظة في الفولدر`,
      },
      action: { en: "Open Photos Folder", ar: "افتح ملف الصور" },
      theme: "sky",
      icon: FolderOpen,
      peekingText: ["IMG", "ME", "PIC"],
      hasPhoto: true,
    },
    {
      id: "map",
      label: "PROJECTS MAP",
      title: { en: "Projects Map", ar: "خريطة المشاريع" },
      subtitle: {
        en: "Cairo, Helwan & live project locations",
        ar: "القاهرة، حلوان ومواقع تنفيذ المشاريع",
      },
      action: { en: "Open Projects Map", ar: "افتح خريطة المشاريع" },
      theme: "sky",
      icon: MapPin,
      peekingText: ["CAI", "HLW", "POS"],
    },
  ];

  const bottomFolders: FolderItemConfig[] = [
    {
      id: "charisma",
      label: "SERVICES",
      title: { en: "My Services", ar: "خدماتي وحلولي" },
      subtitle: {
        en: "Websites, POS systems, mobile apps & UI/UX",
        ar: "مواقع ويب، أنظمة كاشير، تطبيقات وتصميم واجهات",
      },
      action: { en: "Open Services Folder", ar: "افتح ملف الخدمات" },
      theme: "sky",
      icon: Code2,
      peekingText: ["WEB", "POS", "APP"],
    },
    {
      id: "schedule",
      label: "SCHEDULE",
      title: { en: "My Daily Schedule", ar: "جدولي اليومي" },
      subtitle: {
        en: "Coding, UI/UX, gym, football & Al Ahly matches",
        ar: "مواعيد البرمجة، التصميم، التمرين والماتشات",
      },
      action: { en: "Open Schedule Folder", ar: "افتح ملف الجدول" },
      theme: "sky",
      icon: Clock,
      peekingText: ["09:00", "14:00", "19:00"],
    },
    {
      id: "social",
      label: "SOCIALS",
      title: { en: "Social Media Hub", ar: "السوشيال ميديا" },
      subtitle: {
        en: "WhatsApp, Facebook, Instagram, GitHub & LinkedIn",
        ar: "كل حساباتي ولينكات التواصل المباشر",
      },
      action: { en: "Open Socials Folder", ar: "افتح ملف السوشيال" },
      theme: "red",
      icon: Share2,
      peekingText: ["WA", "FB", "IG"],
    },
  ];

  return (
    <section
      id="locker"
      className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-24"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <div className="text-xs font-display tracking-[0.25em] uppercase text-sky-400 mb-2">
            {lang === "en" ? "01.5 / My Personal Space" : "01.5 / دولابي الشخصي"}
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            {lang === "en" ? (
              <>
                Ali&apos;s <span className="text-sky-400">Wardrobe</span> &{" "}
                <span className="text-red-500">World</span>
              </>
            ) : (
              <>
                <span className="text-sky-400">دولابي</span>{" "}
                <span className="text-red-500">وعالمي</span>
              </>
            )}
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            {lang === "en"
              ? "Open the wardrobe doors and click the Trophy, Photos Folder, Projects Route, Schedule, or Socials."
              : "افتح ضلف الدولاب واضغط على الكأس، ملف الصور والذكريات، خريطة المشاريع، الروتين، أو السوشيال ميديا."}
          </p>
        </div>

        <button
          onClick={() => setDoorsOpen(!doorsOpen)}
          className="self-start md:self-auto inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_rgba(14,165,233,0.45)] hover:from-red-500 hover:to-orange-500 transition-all cursor-pointer"
        >
          {doorsOpen ? (
            <>
              <DoorClosed className="w-4 h-4" />
              <span>{lang === "en" ? "Close Wardrobe Doors" : "قفل ضلف الدولاب"}</span>
            </>
          ) : (
            <>
              <DoorOpen className="w-4 h-4" />
              <span>{lang === "en" ? "Open Wardrobe Doors" : "افتح ضلف الدولاب"}</span>
            </>
          )}
        </button>
      </motion.div>

      {/* LARGE MODERN WARDROBE */}
      <motion.div
        initial={{ opacity: 0, y: 55, scale: 0.93 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
        style={{ perspective: "2000px" }}
      >
        <div className="relative rounded-[2rem] p-4 sm:p-7 bg-gradient-to-b from-[#0b1328] via-[#050914] to-[#02040a] border-[3px] border-slate-800 shadow-[0_35px_100px_rgba(0,0,0,0.95),0_0_65px_rgba(14,165,233,0.22)]">
          {/* Top Electric Blue LED Strip */}
          <div className="h-2 w-full rounded-full bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-90 shadow-[0_0_25px_#38bdf8] mb-5" />

          {/* Wardrobe Interior */}
          <div className="relative rounded-2xl bg-[#03060f] border border-sky-500/30 overflow-hidden min-h-[640px] shadow-[inset_0_0_90px_rgba(0,0,0,0.95)]">
            <div
              className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                doorsOpen ? "opacity-100" : "opacity-15"
              } bg-[radial-gradient(circle_at_50%_20%,rgba(14,165,233,0.24),transparent_70%)]`}
            />

            {/* INTERIOR SHELVES */}
            <div className="relative z-10 p-5 sm:p-8 space-y-8">
              {/* SHELF 1: FOLDERS */}
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {topFolders.map((folder, idx) => (
                    <Folder3DCard
                      key={folder.id}
                      item={folder}
                      lang={lang}
                      index={idx}
                      isOpen={doorsOpen}
                      photoCount={photos.length}
                      previewPhotos={photos.slice(0, 3)}
                      onClick={() => setActiveModal(folder.id)}
                    />
                  ))}
                </div>

                {/* Illuminated Glass Shelf Bar */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="mt-6 h-2.5 rounded-full bg-gradient-to-r from-sky-500/20 via-sky-400/65 to-sky-500/20 border-t border-sky-300/70 shadow-[0_6px_22px_rgba(56,189,248,0.4)] origin-center"
                />
              </div>

              {/* SHELF 2: FOLDERS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {bottomFolders.map((folder, idx) => (
                  <Folder3DCard
                    key={folder.id}
                    item={folder}
                    lang={lang}
                    index={idx + 3}
                    isOpen={doorsOpen}
                    onClick={() => setActiveModal(folder.id)}
                  />
                ))}
              </div>
            </div>

            {/* LEFT 3D SWINGING WARDROBE DOOR */}
            <motion.div
              onClick={() => setDoorsOpen(true)}
              animate={{
                rotateY: doorsOpen ? -115 : 0,
                opacity: doorsOpen ? 0 : 1,
              }}
              transition={{ type: "spring", stiffness: 110, damping: 18 }}
              style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
              className={`absolute inset-y-0 left-0 w-1/2 z-20 cursor-pointer bg-gradient-to-br from-[#0d162d] via-[#050914] to-[#02040a] border-r-2 border-sky-400/40 p-6 flex flex-col justify-between ${
                doorsOpen ? "pointer-events-none" : ""
              }`}
            >
              <div className="h-full rounded-xl border border-sky-400/25 p-5 flex flex-col justify-between">
                <div className="font-display text-xs tracking-[0.25em] text-sky-400">
                  ALI MOHAMED ALI
                </div>
                <div className="self-end w-2.5 h-32 rounded-full bg-gradient-to-b from-slate-300 via-slate-500 to-slate-700 shadow-[0_0_16px_rgba(56,189,248,0.45)]" />
                <div className="text-xs text-slate-400 font-display">
                  {lang === "en" ? "CLICK TO OPEN" : "اضغط لفتح الدولاب"}
                </div>
              </div>
            </motion.div>

            {/* RIGHT 3D SWINGING WARDROBE DOOR */}
            <motion.div
              onClick={() => setDoorsOpen(true)}
              animate={{
                rotateY: doorsOpen ? 115 : 0,
                opacity: doorsOpen ? 0 : 1,
              }}
              transition={{ type: "spring", stiffness: 110, damping: 18 }}
              style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
              className={`absolute inset-y-0 right-0 w-1/2 z-20 cursor-pointer bg-gradient-to-bl from-[#0d162d] via-[#050914] to-[#02040a] border-l-2 border-sky-400/40 p-6 flex flex-col justify-between ${
                doorsOpen ? "pointer-events-none" : ""
              }`}
            >
              <div className="h-full rounded-xl border border-sky-400/25 p-5 flex flex-col justify-between">
                <div className="text-end font-display text-xs tracking-[0.25em] text-red-400">
                  AL AHLY • BLACK & BLUE
                </div>
                <div className="self-start w-2.5 h-32 rounded-full bg-gradient-to-b from-slate-300 via-slate-500 to-slate-700 shadow-[0_0_16px_rgba(56,189,248,0.45)]" />
                <div className="text-end text-xs text-sky-400 font-display">
                  {lang === "en" ? "MY VAULT" : "دولابي"}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* RICH DETAIL MODALS */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActiveModal(null);
              setZoomedPhoto(null);
            }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="cyber-card rounded-3xl max-w-4xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 relative"
            >
              <button
                onClick={() => {
                  setActiveModal(null);
                  setZoomedPhoto(null);
                }}
                aria-label="Close"
                className="absolute top-5 end-5 w-9 h-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* MODAL 1: PHOTOS & MEMORIES SPIDER-WEB GALLERY */}
              {activeModal === "photos" && (() => {
                const filteredPhotos =
                  photoFilter === "all"
                    ? photos
                    : photos.filter((p) => classifyPhoto(p.name) === photoFilter);

                return (
                  <div>
                    <div className="flex items-center gap-2.5 text-sky-400 text-xs font-display uppercase tracking-widest mb-2">
                      <FolderOpen className="w-4 h-4" />
                      {lang === "en" ? "SPIDER-WEB MEMORY VAULT" : "شبكة الذكريات العنكبوتية"}
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                        {lang === "en" ? "My Photo Network" : "شبكة صوري وذكرياتي"}
                      </h3>

                      {!zoomedPhoto && (
                        <div className="flex flex-wrap gap-2">
                          {(["all", "portraits", "moments", "creative"] as PhotoCategory[]).map(
                            (cat) => (
                              <button
                                key={cat}
                                onClick={() => setPhotoFilter(cat)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                                  photoFilter === cat
                                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-[0_0_14px_rgba(14,165,233,0.6)]"
                                    : "bg-slate-900/80 border border-sky-400/25 text-slate-300 hover:border-sky-400/60"
                                }`}
                              >
                                {PHOTO_CAT_LABELS[cat][lang]}
                              </button>
                            )
                          )}
                        </div>
                      )}
                    </div>

                    {zoomedPhoto ? (
                      <div className="space-y-4">
                        <div className="relative w-full h-[58vh] rounded-2xl overflow-hidden border border-sky-400/50 bg-black">
                          <Image
                            src={zoomedPhoto.url}
                            alt={PHOTO_CAT_LABELS[classifyPhoto(zoomedPhoto.name)][lang]}
                            fill
                            sizes="(max-width: 768px) 95vw, 800px"
                            className="object-contain"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-xs text-sky-300">
                            {PHOTO_CAT_LABELS[classifyPhoto(zoomedPhoto.name)][lang]}
                          </span>
                          <button
                            onClick={() => setZoomedPhoto(null)}
                            className="px-4 py-2 rounded-full bg-sky-500/20 border border-sky-400/40 text-xs text-sky-200 hover:bg-sky-500 hover:text-white transition-colors cursor-pointer"
                          >
                            {lang === "en" ? "Back to Web" : "رجوع للشبكة"}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative rounded-3xl p-4 sm:p-6 bg-[#02050e] border border-sky-500/30 overflow-hidden">
                        {/* Desktop True Radial Spider-Web Canvas */}
                        <div className="hidden md:block relative w-full h-[640px] overflow-hidden">
                          {/* Center Glowing Spider Hub */}
                          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-24 h-24 rounded-full bg-[#06122b] border-2 border-sky-400 shadow-[0_0_35px_rgba(14,165,233,0.65)] flex flex-col items-center justify-center text-center">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_#ef4444] mb-1" />
                            <span className="font-display font-bold text-xs text-white tracking-wider">
                              ALI WEB
                            </span>
                            <span className="text-[10px] text-sky-300">
                              {filteredPhotos.length}
                            </span>
                          </div>

                          {/* SVG Spider-Web Rings & Radial Threads */}
                          <svg
                            viewBox="0 0 900 640"
                            className="pointer-events-none absolute inset-0 w-full h-full"
                          >
                            {/* Concentric Web Rings */}
                            <circle cx="450" cy="320" r="145" fill="none" stroke="#0EA5E9" strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="6 4" />
                            <circle cx="450" cy="320" r="255" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.3" />
                            <circle cx="450" cy="320" r="340" fill="none" stroke="#EF4444" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="8 6" />

                            {/* Radial Threads from Center to Every Photo Node */}
                            {filteredPhotos.map((_, idx) => {
                              const innerCount = Math.min(6, filteredPhotos.length);
                              const isInner = idx < innerCount;
                              const ringIdx = isInner ? idx : idx - innerCount;
                              const ringTotal = isInner
                                ? innerCount
                                : Math.max(1, filteredPhotos.length - innerCount);
                              const angle =
                                (ringIdx / ringTotal) * Math.PI * 2 -
                                Math.PI / 2 +
                                (isInner ? 0 : 0.25);
                              const rx = isInner ? 165 : 335;
                              const ry = isInner ? 135 : 235;
                              const x2 = 450 + Math.cos(angle) * rx;
                              const y2 = 320 + Math.sin(angle) * ry;
                              return (
                                <line
                                  key={idx}
                                  x1="450"
                                  y1="320"
                                  x2={x2}
                                  y2={y2}
                                  stroke="#38BDF8"
                                  strokeWidth="1.2"
                                  strokeOpacity="0.45"
                                />
                              );
                            })}
                          </svg>

                          {/* Photo Cards Positioned on Spider-Web Nodes */}
                          {filteredPhotos.map((p, idx) => {
                            const cat = classifyPhoto(p.name);
                            const isRed = cat === "creative";
                            const innerCount = Math.min(6, filteredPhotos.length);
                            const isInner = idx < innerCount;
                            const ringIdx = isInner ? idx : idx - innerCount;
                            const ringTotal = isInner
                              ? innerCount
                              : Math.max(1, filteredPhotos.length - innerCount);
                            const angle =
                              (ringIdx / ringTotal) * Math.PI * 2 -
                              Math.PI / 2 +
                              (isInner ? 0 : 0.25);
                            const rxPct = isInner ? 21 : 40;
                            const ryPct = isInner ? 23 : 39;
                            const leftPct = 50 + Math.cos(angle) * rxPct;
                            const topPct = 50 + Math.sin(angle) * ryPct;

                            return (
                              <motion.button
                                key={p.name}
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.35, delay: idx * 0.03 }}
                                whileHover={{ scale: 1.25, zIndex: 40 }}
                                onClick={() => setZoomedPhoto(p)}
                                style={{
                                  left: `${leftPct}%`,
                                  top: `${topPct}%`,
                                }}
                                className={`group absolute -translate-x-1/2 -translate-y-1/2 w-22 h-26 rounded-xl overflow-hidden border-2 bg-[#040917] shadow-[0_10px_25px_rgba(0,0,0,0.85)] cursor-pointer transition-colors ${
                                  isRed
                                    ? "border-red-500/60 hover:border-red-400 shadow-[0_0_18px_rgba(239,68,68,0.35)]"
                                    : "border-sky-400/60 hover:border-sky-300 shadow-[0_0_18px_rgba(14,165,233,0.35)]"
                                }`}
                              >
                                <Image
                                  src={p.url}
                                  alt={PHOTO_CAT_LABELS[cat][lang]}
                                  fill
                                  sizes="96px"
                                  className="object-cover object-top"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-1 bg-gradient-to-t from-black/90 to-transparent flex justify-center">
                                  <span className="text-[8px] font-medium text-sky-200 truncate">
                                    {PHOTO_CAT_LABELS[cat][lang]}
                                  </span>
                                </div>
                              </motion.button>
                            );
                          })}
                        </div>

                        {/* Mobile Fallback Grid (No Filenames) */}
                        <div className="grid md:hidden grid-cols-2 gap-3">
                          {filteredPhotos.map((p) => {
                            const cat = classifyPhoto(p.name);
                            const isRed = cat === "creative";
                            return (
                              <button
                                key={p.name}
                                onClick={() => setZoomedPhoto(p)}
                                className={`group relative aspect-[4/5] rounded-2xl overflow-hidden border-2 bg-[#040917] cursor-pointer ${
                                  isRed ? "border-red-500/50" : "border-sky-400/50"
                                }`}
                              >
                                <Image
                                  src={p.url}
                                  alt={PHOTO_CAT_LABELS[cat][lang]}
                                  fill
                                  sizes="50vw"
                                  className="object-cover object-top"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between">
                                  <span className="text-[10px] text-sky-200">
                                    {PHOTO_CAT_LABELS[cat][lang]}
                                  </span>
                                  <ZoomIn className="w-3.5 h-3.5 text-white/80" />
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* MODAL 2: BUS ROUTE PROJECTS MAP */}
              {activeModal === "map" && (() => {
                const selectedIdx = Math.max(
                  0,
                  MAP_PINS.findIndex((p) => p.id === selectedPin.id)
                );
                const busLeftPct =
                  MAP_PINS.length > 1
                    ? 10 + (selectedIdx / (MAP_PINS.length - 1)) * 80
                    : 50;

                return (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2 text-sky-400 text-xs font-display uppercase tracking-widest mb-1.5">
                        <MapPin className="w-4 h-4 text-red-400" />
                        {lang === "en"
                          ? "PROJECTS TRANSIT ROUTE"
                          : "خط سير مشاريع علي"}
                      </div>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                        {lang === "en"
                          ? "Projects Bus Route"
                          : "خريطة المشاريع — خط المحطات"}
                      </h3>
                      <p className="text-sm text-slate-300 mt-1">
                        {lang === "en"
                          ? "Click any station to drive the bus there and inspect the projects built at that stop."
                          : "اضغط على أي محطة عشان الأتوبيس يتحرك لها ويعرضلك المشاريع المنفذة فيها."}
                      </p>
                    </div>

                    {/* Interactive Bus Route Road */}
                    <div className="relative rounded-2xl p-5 sm:p-8 bg-[#030816] border border-sky-400/35 overflow-hidden">
                      {/* Highway / Route Track */}
                      <div className="relative pt-14 pb-4">
                        {/* Road Base */}
                        <div className="relative h-3 rounded-full bg-slate-900 border border-sky-500/30 shadow-inner">
                          {/* Dashed Center Line */}
                          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-sky-400/50" />
                          {/* Active Route Progress */}
                          <motion.div
                            animate={{ width: `${busLeftPct}%` }}
                            transition={{ type: "spring", stiffness: 160, damping: 22 }}
                            className="absolute left-0 top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-500 to-red-500 opacity-75"
                          />
                        </div>

                        {/* Animated Bus Driving Along the Route */}
                        <motion.div
                          animate={{ left: `${busLeftPct}%` }}
                          transition={{ type: "spring", stiffness: 140, damping: 20 }}
                          className="absolute top-2 -translate-x-1/2 z-20 flex flex-col items-center"
                        >
                          <div className="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 border-2 border-white shadow-[0_0_24px_rgba(56,189,248,0.85)] flex items-center gap-1.5">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                              <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z" />
                            </svg>
                            <span className="text-[10px] font-display font-bold text-white">
                              0{selectedIdx + 1}
                            </span>
                          </div>
                          <div className="w-0.5 h-3 bg-sky-300" />
                        </motion.div>

                        {/* Bus Stops */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                          {MAP_PINS.map((pin, idx) => {
                            const isSelected = pin.id === selectedPin.id;
                            const isRed = pin.color === "red";
                            return (
                              <button
                                key={pin.id}
                                onClick={() => setSelectedPinId(pin.id)}
                                className={`p-3.5 rounded-2xl border text-start transition-all cursor-pointer ${
                                  isSelected
                                    ? isRed
                                      ? "bg-red-950/50 border-red-400 shadow-[0_0_22px_rgba(239,68,68,0.3)] scale-[1.03]"
                                      : "bg-sky-950/55 border-sky-400 shadow-[0_0_22px_rgba(14,165,233,0.3)] scale-[1.03]"
                                    : "bg-[#071127]/75 border-sky-500/25 hover:border-sky-400/60"
                                }`}
                              >
                                <div className="flex items-center justify-between mb-1.5">
                                  <span
                                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                                      isRed
                                        ? "bg-red-500/20 text-red-300"
                                        : "bg-sky-500/20 text-sky-300"
                                    }`}
                                  >
                                    {lang === "en" ? `STOP 0${idx + 1}` : `محطة 0${idx + 1}`}
                                  </span>
                                  <MapPin
                                    className={`w-3.5 h-3.5 ${
                                      isRed ? "text-red-400" : "text-sky-400"
                                    }`}
                                  />
                                </div>
                                <div className="font-display font-bold text-xs sm:text-sm text-white line-clamp-1">
                                  {pin.title[lang]}
                                </div>
                                <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                                  {pin.role[lang]}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Selected Station Projects Details */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-[#071127]/90 border border-sky-400/35 flex flex-col md:flex-row md:items-center justify-between gap-5">
                      <div className="space-y-2 max-w-xl">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-display uppercase bg-red-500/15 border border-red-400/40 text-red-300">
                          {selectedPin.role[lang]}
                        </span>
                        <h4 className="font-display font-bold text-xl text-white">
                          {selectedPin.title[lang]}
                        </h4>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {selectedPin.story[lang]}
                        </p>
                      </div>

                      <div className="space-y-2 shrink-0">
                        <div className="text-[11px] font-display uppercase tracking-wider text-sky-400">
                          {lang === "en" ? "Projects at this Stop:" : "مشاريع المحطة:"}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(selectedPin.projects ?? []).map((proj) => (
                            <a
                              key={proj}
                              href="#projects"
                              onClick={() => setActiveModal(null)}
                              className="px-3.5 py-1.5 rounded-xl bg-sky-500/15 border border-sky-400/45 text-xs font-medium text-sky-200 hover:bg-sky-500 hover:text-white transition-colors"
                            >
                              {proj}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* MODAL 3: AL AHLY TROPHY ROOM */}
              {activeModal === "trophy" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-red-500/60 shadow-[0_0_35px_rgba(239,68,68,0.35)]">
                    <Image
                      src="/images/ali-ahly.jpg"
                      alt="Ali Mohamed Ali - Al Ahly"
                      fill
                      sizes="(max-width: 768px) 90vw, 340px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="md:col-span-7 space-y-4">
                    <span className="px-3 py-1 rounded-full text-xs font-display bg-red-500/20 border border-red-500/50 text-red-300">
                      AL AHLY SC • 1907
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {lang === "en" ? "Al Ahly Trophy & Mentality" : "ركن النادي الأهلي وعقلية البطل"}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {lang === "en"
                        ? "Being an Al Ahly fan isn't just about football — it's a mindset of discipline, consistency, and always aiming for #1."
                        : "تشجيع الأهلي مش مجرد كورة — دي عقلية التزام وإصرار، وإنك دايماً تنافس على المركز الأول في كل مجال."}
                    </p>
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {[
                        { k: "1907", v: lang === "en" ? "Club Heritage" : "تاريخ عريق" },
                        { k: "12+", v: lang === "en" ? "African Champions" : "أبطال أفريقيا" },
                        { k: "#1", v: lang === "en" ? "Winning Standard" : "المركز الأول" },
                      ].map((s) => (
                        <div
                          key={s.k}
                          className="p-3 rounded-2xl bg-red-950/35 border border-red-500/35 text-center"
                        >
                          <div className="font-display font-black text-xl sm:text-2xl text-red-400">
                            {s.k}
                          </div>
                          <div className="text-[11px] text-slate-300 mt-1">{s.v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* MODAL 4: MY SERVICES & SOLUTIONS */}
              {activeModal === "charisma" && (
                <div className="space-y-5">
                  <div>
                    <div className="text-xs font-display tracking-[0.22em] uppercase text-sky-400 mb-1.5">
                      {lang === "en" ? "WHAT I BUILD FOR CLIENTS" : "الخدمات اللي بقدمها"}
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {lang === "en" ? "My Services & Solutions" : "خدماتي وحلولي البرمجية"}
                    </h3>
                    <p className="text-sm text-slate-300 mt-1">
                      {lang === "en"
                        ? "From idea and UI/UX design to full deployment and support."
                        : "من أول الفكرة وتصميم الواجهة لحد البرمجة والتشغيل الفعلي والدعم."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        title: lang === "en" ? "Business Websites" : "مواقع الشركات والمتاجر",
                        desc:
                          lang === "en"
                            ? "Fast, bilingual Next.js sites with strong SEO & modern motion."
                            : "مواقع سريعة بالعربي والإنجليزي بتصميم عصري وSEO قوي.",
                        tag: "Next.js / React",
                      },
                      {
                        title: lang === "en" ? "Desktop & POS Systems" : "أنظمة الكاشير والإدارة",
                        desc:
                          lang === "en"
                            ? "Offline-first retail, pharmacy, restaurant & repair shop software."
                            : "برامج كاشير ومخازن وصيدليات ومطاعم ومراكز صيانة أوفلاين.",
                        tag: "C# / .NET / Electron",
                      },
                      {
                        title: lang === "en" ? "Cloud & Mobile Apps" : "تطبيقات الموبايل والسحابة",
                        desc:
                          lang === "en"
                            ? "Real-time multi-branch sync with Flutter & Firebase."
                            : "تطبيقات متصلة لحظياً لربط الفروع ومتابعة الشغل من الموبايل.",
                        tag: "Flutter / Firebase",
                      },
                      {
                        title: lang === "en" ? "UI / UX Interfaces" : "تصميم واجهات المستخدم",
                        desc:
                          lang === "en"
                            ? "Clean, intuitive dark & light interfaces built for conversion."
                            : "تصميم واجهات مريحة وسهلة الاستخدام بتزود مبيعاتك.",
                        tag: "Figma / Tailwind",
                      },
                    ].map((srv) => (
                      <div
                        key={srv.title}
                        className="p-4 rounded-2xl bg-[#071127]/90 border border-sky-400/35 hover:border-sky-300 transition-colors space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-display font-bold text-sm sm:text-base text-white">
                            {srv.title}
                          </h4>
                          <span className="px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-[10px] font-mono text-sky-300">
                            {srv.tag}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {srv.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <a
                      href="#contact"
                      onClick={() => setActiveModal(null)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-xs font-semibold text-white hover:from-red-500 hover:to-orange-500 transition-all"
                    >
                      {lang === "en" ? "Request a Project" : "اطلب مشروعك الآن"}
                    </a>
                  </div>
                </div>
              )}

              {/* MODAL 5: DAILY ROUTINE — 4 ANIMATED CHARACTERS (NO TIMES) */}
              {activeModal === "schedule" && (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-sky-400 text-xs font-display uppercase tracking-widest mb-1.5">
                      <Calendar className="w-4 h-4" />
                      {lang === "en" ? "LIFESTYLE & DAILY GRIND" : "روتيني وشغفي اليومي"}
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {lang === "en" ? "My Daily Routine" : "روتيني اليومي"}
                    </h3>
                    <p className="text-sm text-slate-300 mt-1">
                      {lang === "en"
                        ? "No fixed clock — just pure daily habits that keep me sharp."
                        : "من غير مواعيد مقيدة — دي العادات اليومية اللي بتبني يومي وشخصيتي."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      {
                        id: "coding",
                        img: "/images/routine-coding.jpg",
                        bubble: lang === "en" ? "Clean Code, Fast Apps! 💻" : "كود نضيف وأداء صاروخي! 💻",
                        title: lang === "en" ? "Full-Stack Coding" : "البرمجة وبناء الأنظمة",
                        desc:
                          lang === "en"
                            ? "Engineering .NET, C#, Next.js & scalable POS systems."
                            : "تطوير مواقع Next.js وأنظمة .NET وكاشير متكاملة.",
                        isRed: false,
                      },
                      {
                        id: "design",
                        img: "/images/routine-design.jpg",
                        bubble: lang === "en" ? "Every Pixel Counts! 🎨" : "كل بكسل في مكانه! 🎨",
                        title: lang === "en" ? "UI / UX & Motion Design" : "تصميم الواجهات والحركة",
                        desc:
                          lang === "en"
                            ? "Crafting dark cyber interfaces & smooth 60fps motion."
                            : "ابتكار واجهات عصرية وحركات ناعمة تخطف العين.",
                        isRed: false,
                      },
                      {
                        id: "gym",
                        img: "/images/routine-gym.jpg",
                        bubble: lang === "en" ? "BEAST MODE! 💪🔥" : "عاش يا وحش! 💪🔥",
                        title: lang === "en" ? "Gym & Fitness" : "الجيم واللياقة البدنية",
                        desc:
                          lang === "en"
                            ? "Heavy training for mental discipline & high energy."
                            : "تمرين تقيل بيبني الانضباط والطاقة طول اليوم.",
                        isRed: true,
                      },
                      {
                        id: "football",
                        img: "/images/routine-football.jpg",
                        bubble: lang === "en" ? "Al Ahly #1 Always! 🦅" : "الأهلي فوق الجميع! 🦅",
                        title: lang === "en" ? "Football & Al Ahly" : "الكورة وماتشات الأهلي",
                        desc:
                          lang === "en"
                            ? "Playing football & cheering the Red Eagle on matchday."
                            : "لعب كورة مع الصحاب وتشجيع نادي القرن في كل بطولة.",
                        isRed: true,
                      },
                    ].map((card, idx) => (
                      <motion.div
                        key={card.id}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: idx * 0.08 }}
                        whileHover={{ y: -5 }}
                        className={`group rounded-2xl p-4 bg-gradient-to-b border flex flex-col items-center text-center relative overflow-hidden ${
                          card.isRed
                            ? "from-[#16070d] to-[#03060f] border-red-500/45 hover:border-red-400"
                            : "from-[#081736] to-[#03060f] border-sky-400/40 hover:border-sky-300"
                        }`}
                      >
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
                          className={`mb-3 px-3.5 py-1 rounded-full text-white text-xs font-bold shadow-lg ${
                            card.isRed
                              ? "bg-gradient-to-r from-red-500 to-orange-500 shadow-red-500/40"
                              : "bg-gradient-to-r from-sky-500 to-blue-600 shadow-sky-500/40"
                          }`}
                        >
                          {card.bubble}
                        </motion.div>

                        <div
                          className={`relative w-44 h-44 rounded-2xl overflow-hidden border-2 mb-3 ${
                            card.isRed
                              ? "border-red-500/50 shadow-[0_0_24px_rgba(239,68,68,0.25)]"
                              : "border-sky-400/50 shadow-[0_0_24px_rgba(14,165,233,0.25)]"
                          }`}
                        >
                          <Image
                            src={card.img}
                            alt={card.title}
                            fill
                            sizes="176px"
                            className="object-cover group-hover:scale-108 transition-transform duration-500"
                          />
                        </div>

                        <h4 className="font-display font-bold text-base text-white">
                          {card.title}
                        </h4>
                        <p className="text-xs text-slate-300 mt-1">{card.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* MODAL 6: SOCIAL HUB */}
              {activeModal === "social" && (
                <div className="space-y-5">
                  <div>
                    <div className="text-xs font-display tracking-[0.22em] uppercase text-sky-400 mb-1.5">
                      {lang === "en" ? "DIRECT CHANNELS" : "منصات التواصل المباشر"}
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {lang === "en" ? "Social Media Hub" : "حساباتي والسوشيال ميديا"}
                    </h3>
                    <p className="text-sm text-slate-300 mt-1">
                      {lang === "en"
                        ? "Pick any platform to connect, follow my daily work, or start a project."
                        : "اختار أي منصة عشان تتابع شغلي، تتواصل معايا مباشرة، أو نبدأ مشروع جديد."}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        name: "WhatsApp",
                        href: "https://wa.me/201157890169",
                        handle: "01157890169",
                        desc:
                          lang === "en"
                            ? "Fastest way to reach me for websites, POS systems & urgent inquiries."
                            : "أسرع طريقة للتواصل معايا لطلب موقع، نظام كاشير، أو استشارة برمجية.",
                        tag: lang === "en" ? "Online Now" : "متاح الآن",
                        bg: "from-[#25D366]/15 to-[#040917] border-[#25D366]/45 hover:border-[#25D366]",
                        iconBg: "bg-[#25D366] text-white",
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89a11.82 11.82 0 0 0-3.48-8.43Z" />
                          </svg>
                        ),
                      },
                      {
                        name: "Facebook",
                        href: "https://www.facebook.com/ABNIHeLwAn",
                        handle: "/ABNIHeLwAn",
                        desc:
                          lang === "en"
                            ? "Project launches, ASAS software updates & tech posts."
                            : "أخبار المشاريع الجديدة، تحديثات برامج ASAS، وبوستات تقنية.",
                        tag: lang === "en" ? "Community" : "المجتمع",
                        bg: "from-[#1877F2]/15 to-[#040917] border-[#1877F2]/45 hover:border-[#1877F2]",
                        iconBg: "bg-[#1877F2] text-white",
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                            <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
                          </svg>
                        ),
                      },
                      {
                        name: "Instagram",
                        href: "https://www.instagram.com/abnihelwan?evlk=ajM2czBnYmhmaGRs",
                        handle: "@abnihelwan",
                        desc:
                          lang === "en"
                            ? "UI/UX reels, workspace setup, lifestyle & Al Ahly matchdays."
                            : "تصميمات واجهات، يوميات الشغل، لايف ستايل وماتشات الأهلي.",
                        tag: lang === "en" ? "Visuals" : "صور وريلز",
                        bg: "from-pink-500/15 to-[#040917] border-pink-500/45 hover:border-pink-400",
                        iconBg: "bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white",
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                          </svg>
                        ),
                      },
                      {
                        name: "LinkedIn",
                        href: "https://www.linkedin.com/in/ali-mohamed-113bb242b/",
                        handle: "ali-mohamed-113bb242b",
                        desc:
                          lang === "en"
                            ? "Professional profile, software engineering milestones & partnerships."
                            : "الملف المهني، الخبرات البرمجية، والشراكات مع الشركات.",
                        tag: lang === "en" ? "Business" : "بيزنس",
                        bg: "from-[#0A66C2]/15 to-[#040917] border-[#0A66C2]/45 hover:border-sky-400",
                        iconBg: "bg-[#0A66C2] text-white",
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                          </svg>
                        ),
                      },
                    ].map((net) => {
                      const isExternal = net.href.startsWith("http");
                      return (
                      <a
                        key={net.name}
                        href={net.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={() => {
                          if (!isExternal) setActiveModal(null);
                        }}
                        className={`p-4 rounded-2xl bg-gradient-to-br border transition-all hover:-translate-y-1 flex flex-col justify-between gap-3 ${net.bg}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shadow ${net.iconBg}`}
                            >
                              {net.icon}
                            </span>
                            <div>
                              <div className="font-display font-bold text-sm text-white">
                                {net.name}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {net.handle}
                              </div>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/15 text-[10px] text-slate-200">
                            {net.tag}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {net.desc}
                        </p>
                      </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
