"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Copy, Check, Mail } from "lucide-react";
import { PROFILE, UI_TEXT } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactSection() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].contact;
  const [copied, setCopied] = useState(false);
  const [fromName, setFromName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "PW52MVmSYB8NFJHCO";
    if (!publicKey) {
      setErrorMsg(
        lang === "en"
          ? "Missing EmailJS Public Key — send it to finish setup."
          : "مفتاح EmailJS Public Key لسه متضافش — ابعتهولي وهفعله فوراً."
      );
      return;
    }

    setSending(true);
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_5gie5f3",
          template_id: "template_pkvjnhh",
          user_id: publicKey,
          template_params: {
            from_name: fromName,
            from_email: fromEmail,
            message,
          },
        }),
      });
      if (!res.ok) throw new Error("EmailJS error");
      setSent(true);
      setFromName("");
      setFromEmail("");
      setMessage("");
      setTimeout(() => setSent(false), 4000);
    } catch {
      setErrorMsg(
        lang === "en"
          ? "Could not send message. Please try WhatsApp or email directly."
          : "حصلت مشكلة في الإرسال، جرب تبعت على واتساب أو الإيميل مباشرة."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <footer id="contact" className="relative pt-16 pb-10 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="cyber-card rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-xs text-sky-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t.badge}
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            {t.heading1} <span className="text-red-500">{t.heading2}</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">{t.subtitle}</p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-sky-400/35 text-xs sm:text-sm text-slate-200 hover:border-sky-400 transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-sky-400" />
              <span>{PROFILE.email}</span>
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-slate-400" />
              )}
            </button>

            <a
              href="https://wa.me/201157890169"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/45 text-xs sm:text-sm text-emerald-300 hover:bg-[#25D366]/25 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89a11.82 11.82 0 0 0-3.48-8.43Z" />
              </svg>
              <span>01157890169</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={fromName}
              onChange={(e) => setFromName(e.target.value)}
              placeholder={t.namePh}
              className="w-full px-4 py-3 rounded-xl bg-[#040711]/80 border border-sky-400/25 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />
            <input
              type="email"
              required
              value={fromEmail}
              onChange={(e) => setFromEmail(e.target.value)}
              placeholder={t.emailPh}
              className="w-full px-4 py-3 rounded-xl bg-[#040711]/80 border border-sky-400/25 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />
          </div>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.msgPh}
            className="w-full px-4 py-3 rounded-xl bg-[#040711]/80 border border-sky-400/25 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 resize-none"
          />
          {errorMsg && (
            <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2">
              {errorMsg}
            </div>
          )}
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-sm font-semibold text-white shadow-[0_0_24px_rgba(14,165,233,0.45)] hover:shadow-[0_0_32px_rgba(239,68,68,0.5)] hover:from-red-500 hover:to-orange-500 transition-all cursor-pointer disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>
              {sending
                ? lang === "en"
                  ? "Sending..."
                  : "جاري الإرسال..."
                : sent
                ? t.sent
                : t.send}
            </span>
          </button>
        </form>
      </motion.div>

      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <span>
          © 2026 {PROFILE.shortName[lang]}. {t.rights}
        </span>
        <span className="font-signature text-2xl text-white/80">
          Ali Mohamed Ali
        </span>
      </div>
    </footer>
  );
}
