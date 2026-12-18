"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { SiKaggle } from "react-icons/si";

const socials = [
  {
    icon: Code2,
    label: "GitHub",
    sub: "github.com/tayade-aniket",
    href: "https://github.com/tayade-aniket",
  },
  {
    icon: Briefcase,
    label: "LinkedIn",
    sub: "linkedin.com/in/aniket-g-tayade",
    href: "https://linkedin.com/in/aniket-g-tayade",
  },
  {
    icon: SiKaggle,
    label: "Kaggle",
    sub: "kaggle.com/annitayade",
    href: "https://www.kaggle.com/annitayade",
  },
  {
    icon: Mail,
    label: "Email",
    sub: "tayadeanni@gmail.com",
    href: "mailto:tayadeanni@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    sub: "+91-8408893028",
    href: "tel:+918408893028",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("tayadeanni@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
      } else {
        setErrorMsg("Failed to send message. Please try again or email directly.");
      }
    } catch {
      setErrorMsg("Network error. Please reach out directly via email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-sky-600 font-semibold mb-3">
            <Sparkles size={14} />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Let&apos;s Build{" "}
            <span className="text-gradient-neural">Intelligent Systems.</span>
          </h2>

          <p className="text-slate-600 text-base leading-relaxed">
            Looking for a <span className="text-slate-900 font-semibold">Gen AI Engineer</span>{" "}
            or Junior Data Scientist with hands-on experience in agentic systems, hybrid RAG,
            guardrails, and federated ML? Send a note or connect directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl glass-panel p-7 sm:p-8 flex flex-col gap-5"
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center py-14 text-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <Check size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Message Sent!</h3>
                <p className="text-sm text-slate-600 max-w-sm">
                  Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono font-semibold text-sky-700 hover:border-sky-400 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono uppercase tracking-wider text-slate-500"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Alex Rivera"
                      className="bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 transition"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-mono uppercase tracking-wider text-slate-500"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="alex@company.com"
                      className="bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 transition"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono uppercase tracking-wider text-slate-500"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about the Gen AI / ML role, architecture, or project..."
                    className="bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 transition resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-mono text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-600 text-white font-bold text-sm hover:brightness-110 transition-all disabled:opacity-50 shadow-[0_10px_24px_-6px_rgba(2,132,199,0.4)] cursor-pointer"
                >
                  <Send size={15} />
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </>
            )}
          </motion.form>

          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Copy Email Card */}
            <div className="rounded-3xl glass-panel p-5 flex items-center justify-between gap-4 border border-sky-200">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-sky-600 font-semibold">
                  Direct Email
                </p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">
                  tayadeanni@gmail.com
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:border-sky-400 text-xs font-mono text-slate-700 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-600" />
                    <span className="text-emerald-700 font-semibold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-sky-600" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location & Availability Card */}
            <div className="rounded-2xl glass-panel px-5 py-3.5 flex items-center gap-3 border border-emerald-200/80">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                <MapPin size={16} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 font-semibold">
                  Location &amp; Availability
                </p>
                <p className="text-xs font-semibold text-slate-800">
                  Pune, India · Open to Relocate
                </p>
              </div>
            </div>

            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-2xl glass-panel glass-card-hover px-5 py-4 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 group-hover:border-sky-300 flex items-center justify-center transition-colors shrink-0">
                    <s.icon
                      size={18}
                      className="text-sky-600 group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{s.label}</p>
                    <p className="text-xs font-mono text-slate-500">{s.sub}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
