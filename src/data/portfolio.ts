import { Lang } from "@/context/LanguageContext";

export type ProjectCategory = "Web App" | "Desktop & POS" | "Mobile & Cloud";

export interface ProjectItem {
  id: string;
  title: { en: string; ar: string };
  category: ProjectCategory;
  summary: { en: string; ar: string };
  description: { en: string; ar: string };
  features: { en: string[]; ar: string[] };
  tech: string[];
  badge: { en: string; ar: string };
  liveUrl: string;
}

export interface SkillItem {
  name: string;
  level: number;
  category: { en: string; ar: string };
}

export interface ExperienceItem {
  period: { en: string; ar: string };
  role: { en: string; ar: string };
  company: { en: string; ar: string };
  description: { en: string; ar: string };
  highlights: { en: string[]; ar: string[] };
}

export function computeAgeFromBirth(now: Date = new Date()): number {
  const birthYear = 2005;
  const birthMonth = 9; // September
  const birthDay = 5;
  let age = now.getFullYear() - birthYear;
  const m = now.getMonth() + 1;
  const d = now.getDate();
  if (m < birthMonth || (m === birthMonth && d < birthDay)) {
    age--;
  }
  return age;
}

export const PROFILE = {
  monogram: "AM",
  name: { en: "ALI MOHAMED ALI", ar: "علي محمد علي" },
  shortName: { en: "Ali Mohamed Ali", ar: "علي محمد علي" },
  age: { en: "21 SANA", ar: "21 سنة" },
  role: { en: "PROGRAMMER & DESIGNER", ar: "مبرمج ومصمم واجهات" },
  welcome: { en: "Welcome to my Portfolio", ar: "أهلاً بك في معرض أعمالي" },
  taglinePrefix: { en: "Turning Ideas into", ar: "نحوّل الأفكار إلى" },
  taglineHighlight: { en: "Reality", ar: "واقع ملموس" },
  quote: { en: "Code • Design • Innovate", ar: "برمجة • تصميم • ابتكار" },
  bio: {
    en: "I'm Ali Mohamed Ali, a passionate Full Stack Developer & Designer focused on building real-world web platforms, POS systems, and scalable software.",
    ar: "أنا علي محمد علي، مطور برمجيات متكامل (Full Stack) ومصمم واجهات، متخصص في بناء مواقع الويب، أنظمة نقاط البيع، والحلول البرمجية المتكاملة.",
  },
  email: "ali.mo7amed.dev@gmail.com",
  location: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
  photo: "/images/ali-profile.png",
};

export const HERO_SKILLS: SkillItem[] = [
  { name: "C#", level: 95, category: { en: "Backend & Desktop", ar: "الباك إند والديسكتوب" } },
  { name: ".NET", level: 90, category: { en: "Backend & Desktop", ar: "الباك إند والديسكتوب" } },
  { name: "React / Next.js", level: 92, category: { en: "Frontend", ar: "الواجهات الأمامية" } },
  { name: "Firebase", level: 88, category: { en: "Cloud & Realtime", ar: "السحابة وقواعد البيانات" } },
];

export const ALL_SKILLS: SkillItem[] = [
  ...HERO_SKILLS,
  { name: "TypeScript", level: 89, category: { en: "Core", ar: "الأساسيات" } },
  { name: "Tailwind CSS", level: 94, category: { en: "Frontend", ar: "الواجهات الأمامية" } },
  { name: "Electron / Node.js", level: 87, category: { en: "Desktop & POS", ar: "أنظمة الديسكتوب" } },
  { name: "Flutter / Firestore", level: 85, category: { en: "Mobile & Cloud", ar: "الموبايل والسحابة" } },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "eljoker-print",
    title: {
      en: "ElJoker Print",
      ar: "الجوكر برنت (ElJoker Print)",
    },
    category: "Web App",
    summary: {
      en: "Commercial printing, honor shields, stamps & industrial safety vests showcase and ordering platform.",
      ar: "منصة إلكترونية متكاملة لعرض وطلب خدمات الطباعة، دروع التكريم، الأختام، وفيستات الأمن الصناعي.",
    },
    description: {
      en: "Designed and developed a modern, fast-loading commercial web platform for ElJoker Print. Tailored product categories for custom honor shields, official stamps, safety vests, and corporate branding with direct client ordering.",
      ar: "تصميم وتطوير موقع تجاري متكامل وسريع لشركة الجوكر برنت، يعرض أقسام الطباعة التجارية، دروع التكريم، الأختام، وفيستات الأمن الصناعي مع تجربة تصفح سلسة وطلب مباشر.",
    },
    features: {
      en: [
        "Custom catalog for shields, stamps & safety gear",
        "Responsive mobile-first Arabic UI",
        "Direct WhatsApp & quote request flow",
      ],
      ar: [
        "عرض احترافي لدروع التكريم والأختام وفيستات الأمن الصناعي",
        "واجهة عربية سريعة ومتجاوبة مع الموبايل",
        "ربط مباشر لطلبات التسعير والتواصل السريع",
      ],
    },
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    badge: { en: "Live Production Site", ar: "موقع فعلي أونلاين" },
    liveUrl: "https://www.eljokerprint.online/",
  },
  {
    id: "asas-law-pro",
    title: {
      en: "ASAS Law Pro v2.2",
      ar: "ASAS Law Pro — إدارة مكاتب المحاماة",
    },
    category: "Web App",
    summary: {
      en: "Integrated digital solution for law firms: cases, powers of attorney, secure archiving & court schedules.",
      ar: "الحل الرقمي المتكامل لإدارة مكاتب المحاماة، متابعة القضايا والتوكيلات، والأرشفة الآمنة.",
    },
    description: {
      en: "A comprehensive legal management platform supporting both local and cloud deployment. Includes case lifecycle tracking, client fee accounting, sensitive document archiving, and smart hearing reminders.",
      ar: "نظام متكامل لإدارة مكاتب المحاماة والاستشارات القانونية يعمل محلياً أو أونلاين، مع متابعة دقيقة لمواعيد الجلسات، إدارة حسابات الموكلين والرسوم، وأرشفة المستندات بأعلى أمان.",
    },
    features: {
      en: [
        "Smart court session scheduler & reminders",
        "Client accounts, fees & financial reports",
        "Encrypted document & POA archiving",
      ],
      ar: [
        "جدول مواعيد ذكي للجلسات وتنبيهات دقيقة",
        "إدارة حسابات الموكلين والرسوم والتقارير المالية",
        "أرشفة آمنة للمستندات والتوكيلات",
      ],
    },
    tech: ["React", "Firebase", "Tailwind CSS"],
    badge: { en: "VER 2.2", ar: "إصدار 2.2" },
    liveUrl: "https://asas-software-solutions.vercel.app/#home",
  },
  {
    id: "pharmacy-pro",
    title: {
      en: "Pharmacy Pro v1.5",
      ar: "Pharmacy Pro — إدارة الصيدليات",
    },
    category: "Mobile & Cloud",
    summary: {
      en: "Pharmacy & medical warehouse management with expiry alerts, barcode scanning & offline sync.",
      ar: "نظام مبتكر لإدارة الصيدليات ومستودعات الأدوية مع تنبيهات الصلاحية ومزامنة الفروع.",
    },
    description: {
      en: "Built for pharmacies and medical distributors. Tracks batch expiration dates, supports rapid camera/barcode scanning, thermal receipt printing, and works offline with automatic branch sync.",
      ar: "نظام لإدارة الصيدليات ومخازن الأدوية يتابع تواريخ انتهاء الصلاحية، ويدعم مسح الباركود بالكاميرا، وطباعة الفواتير حرارياً، ويعمل أوفلاين مع مزامنة لحظية للفروع.",
    },
    features: {
      en: [
        "Instant expiry date & low-stock alerts",
        "Fast barcode & camera scanning + thermal print",
        "Offline-first with real-time branch sync",
      ],
      ar: [
        "تنبيهات فورية لتواريخ الصلاحية والنواقص",
        "دعم مسح الباركود السريع والطباعة الحرارية",
        "يعمل أوفلاين مع مزامنة الفروع عند توفر الإنترنت",
      ],
    },
    tech: ["Flutter", "Firestore", "Firebase"],
    badge: { en: "VER 1.5", ar: "إصدار 1.5" },
    liveUrl: "https://asas-software-solutions.vercel.app/#home",
  },
  {
    id: "asas-market-pos",
    title: {
      en: "ASAS Market POS v3.0",
      ar: "ASAS Market POS — كاشير السوبر ماركت",
    },
    category: "Desktop & POS",
    summary: {
      en: "High-speed desktop POS for retail & supermarkets with smart scale support and automated inventory.",
      ar: "نظام بيع مكتبي متطور للمحلات والسوبر ماركت مع دعم الموازين الذكية والجرد الآلي.",
    },
    description: {
      en: "Desktop retail & supermarket POS engineered with Electron and Node.js. Operates completely offline after initial activation, supports digital weighing scales, dual-barcode printing, and net profit & tax reporting.",
      ar: "نظام كاشير مكتبي للمحلات التجارية والسوبر ماركت يعمل دون اتصال بعد التفعيل الأول، ويدعم الموازين الذكية، طباعة الباركود المزدوج، والجرد الآلي وحسابات الضرائب والأرباح.",
    },
    features: {
      en: [
        "Offline-first architecture after activation",
        "Smart scales & dual-barcode printing",
        "Automated inventory, taxes & net profit",
      ],
      ar: [
        "يعمل أوفلاين بالكامل بعد التفعيل الأول",
        "دعم الموازين الذكية وطباعة الباركود المزدوج",
        "جرد آلي وحسابات الضرائب والأرباح الصافية",
      ],
    },
    tech: ["Electron", "Node.js", "SQLite"],
    badge: { en: "VER 3.0", ar: "إصدار 3.0" },
    liveUrl: "https://asas-software-solutions.vercel.app/#home",
  },
  {
    id: "asas-service",
    title: {
      en: "ASAS Service v1.0.3",
      ar: "ASAS Service — إدارة مراكز الصيانة",
    },
    category: "Desktop & POS",
    summary: {
      en: "Repair & maintenance center desktop app: device intake, spare parts, invoices & cash drawer control.",
      ar: "برنامج مكتبي لمتابعة طلبات الصيانة، قطع الغيار، العملاء، والفواتير بواجهة عربية واضحة.",
    },
    description: {
      en: "End-to-end repair shop management from device intake to delivery. Tracks repair statuses, spare parts inventory, expenses, cash drawer open/close logs, and role-based staff permissions.",
      ar: "من استلام الجهاز إلى تسليمه: متابعة حالات الصيانة، إدارة العملاء وقطع الغيار، الفواتير والمصروفات، فتح وإغلاق الدرج، وصلاحيات فريق العمل.",
    },
    features: {
      en: [
        "Device intake-to-delivery status tracking",
        "Spare parts inventory & expense archive",
        "Cash drawer control & team permissions",
      ],
      ar: [
        "متابعة دقيقة لحالات الأجهزة وطلبات الصيانة",
        "إدارة قطع الغيار والفواتير والمصروفات",
        "التحكم في الدرج وسجل العمليات وصلاحيات الفريق",
      ],
    },
    tech: ["C#", ".NET", "Windows Desktop"],
    badge: { en: "VER 1.0.3", ar: "إصدار 1.0.3" },
    liveUrl: "https://asas-software-solutions.vercel.app/#home",
  },
  {
    id: "resto-cafe-pos",
    title: {
      en: "Resto & Cafe POS v2.1",
      ar: "Resto & Cafe POS — إدارة المطاعم",
    },
    category: "Web App",
    summary: {
      en: "Interactive floor & table layout, smart kitchen display (KDS), recipe costing & delivery tracking.",
      ar: "نظام إدارة المطاعم والكافيهات بتخطيط تفاعلي للطاولات وشاشة مطبخ ذكية وتتبع التوصيل.",
    },
    description: {
      en: "Complete restaurant & cafe management system featuring an interactive table floor plan, real-time Kitchen Display System (KDS), recipe & ingredient cost calculation, and delivery captain tracking.",
      ar: "نظام متكامل للمطاعم والكافيهات يضم تخطيطاً تفاعلياً للطاولات والصالات، شاشة مطبخ ذكية لتتبع التجهيز، حساب تكلفة المكونات، ونظام توصيل مدمج.",
    },
    features: {
      en: [
        "Interactive table & hall floor planner",
        "Smart Kitchen Display System (KDS)",
        "Recipe costing & delivery captain tracking",
      ],
      ar: [
        "تخطيط تفاعلي للطاولات والصالات",
        "شاشة مطبخ ذكية لتتبع تجهيز الطلبات",
        "حساب تكلفة المكونات وتتبع كابتن التوصيل",
      ],
    },
    tech: ["Firebase", "Tailwind CSS", "React"],
    badge: { en: "VER 2.1", ar: "إصدار 2.1" },
    liveUrl: "https://asas-software-solutions.vercel.app/#home",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: { en: "2024 — Present", ar: "2024 — حتى الآن" },
    role: {
      en: "Founder & Full Stack Developer",
      ar: "مؤسس ومطور برمجيات متكامل (Full Stack)",
    },
    company: {
      en: "ASAS Software Solutions",
      ar: "أساس للحلول البرمجية (ASAS)",
    },
    description: {
      en: "Architecting and shipping commercial POS systems, law & pharmacy management software, and custom web platforms for businesses.",
      ar: "تصميم وتطوير أنظمة الكاشير ونقاط البيع، وبرامج إدارة الصيدليات ومكاتب المحاماة ومراكز الصيانة ومواقع الشركات.",
    },
    highlights: {
      en: ["C# / .NET & Electron Desktop", "React, Next.js & Firebase", "Offline-First POS Systems"],
      ar: ["أنظمة ديسكتوب C# / .NET و Electron", "مواقع React و Next.js و Firebase", "أنظمة نقاط بيع تعمل أوفلاين"],
    },
  },
  {
    period: { en: "2023 — Present", ar: "2023 — حتى الآن" },
    role: {
      en: "Freelance Web Developer & UI/UX Designer",
      ar: "مطور ويب ومصمم واجهات مستقل",
    },
    company: {
      en: "Commercial Clients (e.g. ElJoker Print)",
      ar: "عملاء وشركات (مثل الجوكر برنت)",
    },
    description: {
      en: "Designing and launching responsive, high-conversion commercial websites and brand showcases tailored to client operations.",
      ar: "تصميم وإطلاق مواقع تجارية سريعة ومتجاوبة تخدم هوية العميل وتسهل طلب الخدمات أونلاين.",
    },
    highlights: {
      en: ["Next.js & Tailwind CSS", "Bilingual AR/EN Interfaces", "Custom Motion & UX"],
      ar: ["تطوير بـ Next.js و Tailwind", "واجهات عربية وإنجليزية متكاملة", "تجربة مستخدم وحركة احترافية"],
    },
  },
];

export const UI_TEXT: Record<
  Lang,
  {
    nav: {
      home: string;
      about: string;
      projects: string;
      skills: string;
      experience: string;
      contact: string;
    };
    available: string;
    hero: {
      aboutTitle: string;
      learnMore: string;
      projectsTitle: string;
      projectsDesc: string;
      viewProjects: string;
      skillsTitle: string;
      viewSkills: string;
      expTitle: string;
      expDesc: string;
      viewExp: string;
      contactMe: string;
      letsWork: string;
      scrollDown: string;
    };
    about: {
      eyebrow: string;
      heading1: string;
      heading2: string;
      badge: string;
      headline1: string;
      headlineBlue: string;
      headlineAnd: string;
      headlineRed: string;
      extraBio: string;
      bullet1: string;
      bullet2: string;
      stats: { label: string; value: string; sub: string }[];
    };
    projects: {
      eyebrow: string;
      heading1: string;
      heading2: string;
      subtitle: string;
      all: string;
      keyFeatures: string;
      visitLive: string;
    };
    skills: {
      eyebrow: string;
      heading1: string;
      heading2: string;
    };
    experience: {
      eyebrow: string;
      heading1: string;
      heading2: string;
    };
    contact: {
      badge: string;
      heading1: string;
      heading2: string;
      subtitle: string;
      namePh: string;
      emailPh: string;
      msgPh: string;
      send: string;
      sent: string;
      rights: string;
    };
  }
> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
    },
    available: "Available for Work",
    hero: {
      aboutTitle: "About Me",
      learnMore: "Learn More",
      projectsTitle: "My Projects",
      projectsDesc: "Real production websites, POS & business systems.",
      viewProjects: "View Projects",
      skillsTitle: "My Skills",
      viewSkills: "View Skills",
      expTitle: "Experience",
      expDesc: "Building solutions and turning ideas into success.",
      viewExp: "View Experience",
      contactMe: "Contact Me",
      letsWork: "Let's work together!",
      scrollDown: "Scroll Down",
    },
    about: {
      eyebrow: "01 / Identity",
      heading1: "About",
      heading2: "Me",
      badge: "Ali Mohamed Ali — Full Stack & UI/UX",
      headline1: "Crafting real-world software with",
      headlineBlue: "clean architecture",
      headlineAnd: "and",
      headlineRed: "bold motion",
      extraBio:
        "I build everything from commercial web platforms like ElJoker Print to offline-first desktop POS and cloud management systems.",
      bullet1: "End-to-End Product Delivery",
      bullet2: "60fps Interactive UI",
      stats: [
        { label: "Age", value: "21", sub: "Years Young" },
        { label: "Systems Shipped", value: "6+", sub: "Web, POS & Mobile" },
        { label: "Core Focus", value: "Full Stack", sub: ".NET, React & Next.js" },
        { label: "Location", value: "Egypt", sub: "Cairo, Egypt" },
      ],
    },
    projects: {
      eyebrow: "02 / Real Work",
      heading1: "Featured",
      heading2: "Projects",
      subtitle: "Real websites & software systems I designed and engineered.",
      all: "All",
      keyFeatures: "Key Features",
      visitLive: "Open Live Site",
    },
    skills: {
      eyebrow: "03 / Arsenal",
      heading1: "Technical",
      heading2: "Skills",
    },
    experience: {
      eyebrow: "04 / Journey",
      heading1: "Work",
      heading2: "Experience",
    },
    contact: {
      badge: "Let's build something extraordinary",
      heading1: "Get in",
      heading2: "Touch",
      subtitle:
        "Have a website, POS system, or custom software idea in mind? Drop a message and let's talk.",
      namePh: "Your Name",
      emailPh: "Your Email",
      msgPh: "Tell me about your project...",
      send: "Send Message",
      sent: "Message Sent!",
      rights: "All rights reserved.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "عني",
      projects: "أعمالي",
      skills: "مهاراتي",
      experience: "الخبرات",
      contact: "تواصل معي",
    },
    available: "متاح للعمل",
    hero: {
      aboutTitle: "نبذة عني",
      learnMore: "اعرف المزيد",
      projectsTitle: "أعمالي",
      projectsDesc: "مواقع فعلية وأنظمة إدارة ونقاط بيع متكاملة.",
      viewProjects: "عرض المشاريع",
      skillsTitle: "مهاراتي",
      viewSkills: "عرض المهارات",
      expTitle: "الخبرات",
      expDesc: "بناء حلول برمجية وتحويل الأفكار لنجاح حقيقي.",
      viewExp: "عرض الخبرات",
      contactMe: "تواصل معي",
      letsWork: "يلا نشتغل سوا!",
      scrollDown: "انزل للأسفل",
    },
    about: {
      eyebrow: "01 / الهوية",
      heading1: "نبذة",
      heading2: "عني",
      badge: "علي محمد علي — مبرمج ومصمم واجهات",
      headline1: "أصنع برمجيات حقيقية تجمع بين",
      headlineBlue: "الأداء القوي",
      headlineAnd: "و",
      headlineRed: "التصميم الجذاب",
      extraBio:
        "طورت مواقع تجارية فعلية زي الجوكر برنت وأنظمة كاشير وإدارة شركات وصيدليات ومكاتب محاماة تعمل أونلاين وأوفلاين.",
      bullet1: "تنفيذ متكامل من الفكرة للإطلاق",
      bullet2: "واجهات تفاعلية سريعة 60fps",
      stats: [
        { label: "العمر", value: "21", sub: "سنة" },
        { label: "مشاريع فعلية", value: "+6", sub: "ويب، كاشير وموبايل" },
        { label: "التخصص", value: "Full Stack", sub: ".NET و React و Next.js" },
        { label: "الموقع", value: "مصر", sub: "القاهرة، مصر" },
      ],
    },
    projects: {
      eyebrow: "02 / أعمالي الحقيقية",
      heading1: "أبرز",
      heading2: "المشاريع",
      subtitle: "مواقع وأنظمة برمجية حقيقية قمت بتصميمها وبرمجتها.",
      all: "الكل",
      keyFeatures: "أهم المميزات",
      visitLive: "زيارة الموقع لايف",
    },
    skills: {
      eyebrow: "03 / الترسانة التقنية",
      heading1: "المهارات",
      heading2: "التقنية",
    },
    experience: {
      eyebrow: "04 / المسيرة",
      heading1: "الخبرات",
      heading2: "العملية",
    },
    contact: {
      badge: "خلينا نبني حاجة مميزة سوا",
      heading1: "تواصل",
      heading2: "معي",
      subtitle:
        "عندك فكرة موقع، نظام كاشير، أو برنامج مخصص لنشاطك؟ ابعتلي رسالة وهرد عليك فوراً.",
      namePh: "الاسم",
      emailPh: "البريد الإلكتروني",
      msgPh: "احكيلي عن مشروعك...",
      send: "إرسال الرسالة",
      sent: "تم الإرسال!",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};
