import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ onResumeDownload }) {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = personalInfo.resumeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onResumeDownload?.();
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-4 pt-28 pb-20 sm:px-6 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Staggered Typography & CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          {/* Status / Academic Pill */}
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-rose-400/25 bg-rose-500/[0.08] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
            </span>
            <span className="font-mono text-xs tracking-wide text-rose-100">
              {personalInfo.degree} • {personalInfo.academicYear}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{' '}
            <span className="text-gradient-primary block sm:inline">
              {personalInfo.name}.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 font-display text-xl font-medium tracking-tight text-gradient-accent sm:text-2xl"
          >
            {personalInfo.heroSubtitle}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {personalInfo.heroIntro}
          </motion.p>

          {/* Primary & Secondary Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 p-[1px] shadow-[0_0_34px_-6px_rgba(244,63,94,0.55)] transition-shadow duration-200 hover:shadow-[0_0_44px_-4px_rgba(225,29,72,0.7)]"
            >
              <span className="inline-flex items-center gap-2 rounded-[11px] bg-[#12080c]/90 px-6 py-3.5 text-sm font-semibold text-white transition group-hover:bg-transparent">
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </span>
            </motion.a>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={handleDownloadResume}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition duration-200 hover:border-rose-400/50 hover:bg-rose-500/10 hover:text-white"
            >
              <Download className="h-4 w-4 text-rose-400 transition-transform duration-200 group-hover:translate-y-0.5" />
              Download Resume
            </motion.button>
          </motion.div>

          {/* Minimalist Socials & Location */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6 text-xs text-slate-400"
          >
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-rose-300"
            >
              <Github className="h-4 w-4" />
              <span>github.com/palhadeankush-design</span>
            </a>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-rose-300"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn Profile</span>
            </a>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span className="font-mono text-slate-500">{personalInfo.college}</span>
          </motion.div>
        </motion.div>

        {/* Right Column: Portrait Showcase with Crimson Orbital Aura */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[390px]"
        >
          {/* Ambient backglow behind portrait */}
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-rose-600/25 via-red-500/15 to-orange-500/20 opacity-80 blur-3xl" />

          {/* Subtle rotating gradient ring accent */}
          <div className="pointer-events-none absolute -inset-[1px] overflow-hidden rounded-3xl opacity-55">
            <div className="animate-spin-slow absolute -inset-24 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(244,63,94,0.45)_60deg,transparent_120deg,rgba(239,68,68,0.35)_240deg,transparent_300deg)]" />
          </div>

          {/* Outer Glassmorphic Frame */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="glass-panel relative rounded-3xl p-3 sm:p-3.5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-rose-300/15 bg-[#0b0608]">
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.profileImageAlt}
                className="aspect-[4/5] w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
              />

              {/* Subtle bottom gradient overlay for legible caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080406] via-[#080406]/75 to-transparent" />

              {/* Bottom caption inside frame */}
              <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {personalInfo.name}
                  </p>
                  <p className="font-mono text-[11px] text-rose-300/95">
                    B.E. IT • {personalInfo.academicYear}
                  </p>
                </div>
                {personalInfo.isProfilePlaceholder ? (
                  <span className="rounded-md border border-white/15 bg-black/60 px-2 py-1 font-mono text-[10px] tracking-wider text-slate-300 uppercase backdrop-blur-md">
                    Replaceable Photo
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-rose-200 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    Pune, IN
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Floating HUD Chip 1 */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -top-4 -right-2 hidden items-center gap-2 rounded-xl border-rose-400/20 px-3.5 py-2 sm:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-rose-400" />
            <span className="font-mono text-[11px] text-slate-200">Web &amp; Full-Stack</span>
          </motion.div>

          {/* Floating HUD Chip 2 */}
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="glass-panel absolute -bottom-4 -left-3 hidden items-center gap-2 rounded-xl border-rose-400/20 px-3.5 py-2 sm:flex"
          >
            <Terminal className="h-3.5 w-3.5 text-red-400" />
            <span className="font-mono text-[11px] text-slate-200">PCET NMIET, Pune</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
