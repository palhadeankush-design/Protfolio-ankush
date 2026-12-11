import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

export default function Contact({ onNotify }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      onNotify?.('Email address copied to clipboard');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.(`Email: ${personalInfo.email}`);
    }
  };

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.subject.trim() ||
      !formState.message.trim()
    ) {
      setError('Please fill in all fields before sending.');
      return;
    }

    setSubmitted(true);
    onNotify?.('Message prepared! You can also send directly via your email app.');
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    formState.subject || `Portfolio Inquiry from ${formState.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Ankush,\n\nName: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  )}`;

  return (
    <section id="contact" className="relative scroll-mt-20 px-4 pt-24 pb-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title="Let's build something meaningful."
          subtitle="Open to internships, collaborative web projects, and software engineering conversations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <SpotlightCard hoverLift className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-400/25 bg-rose-500/15 text-rose-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-slate-400 uppercase">Email</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {personalInfo.email}
                    </p>
                    {personalInfo.isEmailPlaceholder && (
                      <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                        Placeholder — update in portfolioData.js
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-rose-400/45 hover:text-white"
                >
                  {copied ? <Check className="h-4 w-4 text-rose-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </SpotlightCard>

            {/* LinkedIn Card */}
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <SpotlightCard hoverLift className="p-6" spotlightColor="rgba(225, 29, 72, 0.16)">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-400/25 bg-red-500/15 text-red-300">
                      <Linkedin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs text-slate-400 uppercase">LinkedIn</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        Ankush Palhade
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">Connect professionally</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </SpotlightCard>
            </a>

            {/* GitHub Card */}
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <SpotlightCard hoverLift className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-slate-200">
                      <Github className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs text-slate-400 uppercase">GitHub</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        @palhadeankush-design
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">Repositories &amp; code</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </SpotlightCard>
            </a>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-7 sm:p-9" spotlightColor="rgba(244, 63, 94, 0.15)">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block font-mono text-xs tracking-wider text-slate-300 uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-[#0d070a]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-rose-400/65 focus:ring-2 focus:ring-rose-500/20"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block font-mono text-xs tracking-wider text-slate-300 uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-[#0d070a]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-rose-400/65 focus:ring-2 focus:ring-rose-500/20"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block font-mono text-xs tracking-wider text-slate-300 uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Project collaboration, internship, or hello"
                    className="w-full rounded-xl border border-white/10 bg-[#0d070a]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-red-400/65 focus:ring-2 focus:ring-red-500/20"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-xs tracking-wider text-slate-300 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell me about what you're building..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0d070a]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition outline-none focus:border-rose-400/65 focus:ring-2 focus:ring-rose-500/20"
                    required
                  />
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2.5 text-xs text-rose-200"
                    >
                      {error}
                    </motion.p>
                  )}

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="rounded-xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-100"
                    >
                      <p className="font-medium">
                        Thanks, {formState.name}! Your message is ready.
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        Since this is a static frontend, click &ldquo;Open in Mail App&rdquo; below to dispatch it directly, or connect Formspree / EmailJS in Contact.jsx.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(244,63,94,0.55)] transition hover:shadow-[0_0_36px_-4px_rgba(225,29,72,0.7)]"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </motion.button>

                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-rose-400/45 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-rose-400" />
                    Open in Mail App
                  </motion.a>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
