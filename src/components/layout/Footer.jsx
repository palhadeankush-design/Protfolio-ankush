import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-rose-500/15 bg-[#060407]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {personalInfo.degree} • {personalInfo.college}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ y: -2 }}
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-rose-400/45 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </motion.a>
          <motion.a
            whileHover={{ y: -2 }}
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-red-400/45 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </motion.a>
          <motion.a
            whileHover={{ y: -2 }}
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition hover:border-rose-400/45 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </motion.a>
          <motion.a
            whileHover={{ y: -2 }}
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-100 transition hover:border-rose-400/50 hover:text-white"
          >
            Top <ArrowUp className="h-3.5 w-3.5" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
