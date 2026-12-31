"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  Globe,
  MapPin,
  GraduationCap,
  Briefcase,
  Code2,
  User,
  Printer,
  ArrowLeft,
  Cog,
  Languages,
} from "lucide-react";

export default function CVPage() {
  return (
    <div className="min-h-screen bg-[#e8eef7] text-slate-900 py-8 px-4 sm:px-6 print:bg-white print:p-0">
      {/* Top Action Bar (Hidden in PDF Print) */}
      <div className="max-w-5xl mx-auto mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-100 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1e3a8a] text-white text-xs sm:text-sm font-semibold hover:bg-[#1d4ed8] transition-colors shadow-md cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Download / Print PDF</span>
        </button>
      </div>

      {/* A4 CV Sheet */}
      <article className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 print:shadow-none print:border-0 print:rounded-none">
        {/* HEADER */}
        <header className="px-4 sm:px-10 py-7 border-b-2 border-[#1e3a8a]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 shrink-0 rounded-full overflow-hidden border-4 border-[#2563eb]/30 shadow-md">
              <Image
                src="/images/ali-profile.png"
                alt="Ali Mohamed Ali"
                fill
                sizes="112px"
                priority
                className="object-cover object-top"
              />
            </div>
            <div>
              <h1 className="text-xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                Ali Mohamed Ali
              </h1>
              <div className="text-base sm:text-lg font-bold text-[#1e40af] mt-0.5">
                Software Developer (Full Stack &amp; Desktop)
              </div>
              <div className="text-xs sm:text-sm text-slate-500 mt-1 tracking-wide">
                Build &nbsp;|&nbsp; Develop &nbsp;|&nbsp; Create
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs sm:text-[13px] text-slate-700">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#1d4ed8] shrink-0" />
              <span>ali.mo7amed.dev@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#1d4ed8] shrink-0" />
              <span>+20 115 789 0169</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#1d4ed8] shrink-0" />
              <span>linkedin.com/in/ali-mohamed-113bb242b</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#1d4ed8] shrink-0" />
              <span>Helwan, Cairo, Egypt</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#1d4ed8] shrink-0" />
              <span>BIS — Taiba Higher Institute, Maadi</span>
            </div>
          </div>
        </header>

        {/* BODY: 2 COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* LEFT SIDEBAR */}
          <aside className="md:col-span-4 bg-[#f1f6fd] px-6 sm:px-7 py-7 space-y-7 border-b md:border-b-0 md:border-r border-slate-200">
            {/* Technical Skills */}
            <section>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center">
                  <Cog className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Technical Skills
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-[13px] text-slate-700">
                <div>
                  <h3 className="font-bold text-[#1e3a8a] border-l-2 border-[#2563eb] pl-2 mb-1.5">
                    Frontend Development
                  </h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>React &amp; Next.js</li>
                    <li>TypeScript &amp; JavaScript</li>
                    <li>Tailwind CSS &amp; HTML5 / CSS3</li>
                    <li>Framer Motion &amp; Responsive UI</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-[#1e3a8a] border-l-2 border-[#2563eb] pl-2 mb-1.5">
                    Backend &amp; Desktop
                  </h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>C# &amp; .NET</li>
                    <li>Electron &amp; Node.js</li>
                    <li>Windows Desktop Applications</li>
                    <li>Offline-First Architecture</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-[#1e3a8a] border-l-2 border-[#2563eb] pl-2 mb-1.5">
                    Mobile, Cloud &amp; Data
                  </h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Firebase &amp; Firestore</li>
                    <li>Flutter Mobile Apps</li>
                    <li>SQLite &amp; SQL Server</li>
                    <li>RESTful APIs &amp; CRUD Systems</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-[#1e3a8a] border-l-2 border-[#2563eb] pl-2 mb-1.5">
                    Product Domains
                  </h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Point-of-Sale (POS) Systems</li>
                    <li>Inventory, Sales &amp; Barcode</li>
                    <li>Law Office &amp; Pharmacy Software</li>
                    <li>Commercial E-Catalog Websites</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Languages */}
            <section>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center">
                  <Languages className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Languages
                </h2>
              </div>

              <div className="space-y-3 text-xs sm:text-[13px]">
                <div>
                  <div className="flex justify-between font-semibold text-slate-800 mb-1">
                    <span>Arabic</span>
                    <span className="text-slate-500 font-normal">Native</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full w-full bg-[#2563eb] rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-semibold text-slate-800 mb-1">
                    <span>English</span>
                    <span className="text-slate-500 font-normal">Intermediate</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full w-[68%] bg-[#2563eb] rounded-full" />
                  </div>
                </div>
              </div>
            </section>
          </aside>

          {/* RIGHT MAIN CONTENT */}
          <main className="md:col-span-8 px-6 sm:px-8 py-7 space-y-7">
            {/* Professional Summary */}
            <section>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center">
                  <User className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Professional Summary
                </h2>
              </div>
              <p className="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed">
                Passionate Full Stack &amp; Desktop Software Developer with a strong
                foundation in Business Information Systems (BIS). Founder of{" "}
                <strong>ASAS Software Solutions</strong>, specializing in building
                commercial websites, offline-first POS systems, and business management
                platforms using C#, .NET, React, Next.js, Electron, and Firebase.
              </p>
            </section>

            {/* Experience */}
            <section>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Experience
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm sm:text-base text-[#0f172a]">
                      Founder &amp; Full Stack Developer
                    </h3>
                    <span className="text-xs font-semibold text-[#1e40af]">
                      2024 – Present
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mb-2">
                    ASAS Software Solutions | Cairo, Egypt
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-[13px] text-slate-700 space-y-1">
                    <li>
                      Architected and shipped POS, pharmacy, law firm, and repair-center
                      desktop &amp; cloud software.
                    </li>
                    <li>
                      Built offline-first Windows applications using C#/.NET and Electron
                      with barcode &amp; thermal printing.
                    </li>
                    <li>
                      Delivered end-to-end UI/UX, database design, and client support.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm sm:text-base text-[#0f172a]">
                      Freelance Web Developer &amp; UI/UX Designer
                    </h3>
                    <span className="text-xs font-semibold text-[#1e40af]">
                      2023 – Present
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mb-2">
                    Commercial Clients (e.g. ElJoker Print)
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-[13px] text-slate-700 space-y-1">
                    <li>
                      Designed and launched responsive bilingual (AR/EN) commercial
                      websites using Next.js and Tailwind CSS.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Selected Projects */}
            <section>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Selected Projects
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                {[
                  {
                    name: "ElJoker Print (eljokerprint.online)",
                    status: "Live Production",
                    desc: "Commercial printing, honor shields, stamps & industrial safety gear platform.",
                    tech: "Next.js • React • Tailwind • TypeScript",
                  },
                  {
                    name: "ASAS Law Pro v2.2",
                    status: "Production",
                    desc: "Law office case management, court schedules, client fees & document archiving.",
                    tech: "React • Firebase • Tailwind CSS",
                  },
                  {
                    name: "Pharmacy Pro v1.5",
                    status: "Production",
                    desc: "Pharmacy & medical warehouse app with expiry alerts & branch sync.",
                    tech: "Flutter • Firestore • Firebase",
                  },
                  {
                    name: "ASAS Market POS v3.0",
                    status: "Production",
                    desc: "Offline-first supermarket POS with smart scales & barcode printing.",
                    tech: "Electron • Node.js • SQLite",
                  },
                  {
                    name: "ASAS Service v1.0.3",
                    status: "Production",
                    desc: "Repair center desktop app for device intake, spare parts & cash drawer.",
                    tech: "C# • .NET • Windows Desktop",
                  },
                  {
                    name: "Resto & Cafe POS v2.1",
                    status: "Production",
                    desc: "Interactive table layout, Kitchen Display System (KDS) & delivery tracking.",
                    tech: "Firebase • React • Tailwind CSS",
                  },
                ].map((proj) => (
                  <div
                    key={proj.name}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-[#0f172a]">{proj.name}</span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#1e40af] text-[10px] font-semibold shrink-0">
                        {proj.status}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-snug">{proj.desc}</p>
                    <div className="text-[11px] font-semibold text-[#1e3a8a]">
                      {proj.tech}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-8 h-8 rounded-full bg-[#1e3a8a] text-white flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Education
                </h2>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
                <div>
                  <span className="font-bold text-[#0f172a]">
                    Business Information Systems (BIS)
                  </span>
                  <span className="text-slate-600">
                    {" "}
                    — Taiba Higher Institute, Maadi, Egypt
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#1e40af]">
                  In Progress
                </span>
              </div>
            </section>
          </main>
        </div>
      </article>
    </div>
  );
}
