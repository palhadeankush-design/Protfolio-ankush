import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Code2, Cpu, FolderGit2, GraduationCap } from 'lucide-react';
import { aboutContent, getPortfolioStats } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

const statIcons = {
  year: GraduationCap,
  branch: Cpu,
  projects: FolderGit2,
  technologies: Code2,
};

function AnimatedStatValue({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const isPureNumeric = /^\d+$/.test(value);
  const target = isPureNumeric ? parseInt(value, 10) : null;
  const [display, setDisplay] = useState(isPureNumeric ? '00' : value);

  useEffect(() => {
    if (!inView || target === null) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, target, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(String(Math.round(latest)).padStart(2, '0'));
      },
    });
    return () => controls.stop();
  }, [inView, target, value]);

  return <span ref={ref}>{isPureNumeric ? display : value}</span>;
}

export default function About() {
  const stats = getPortfolioStats();

  return (
    <section id="about" className="relative scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Curious mind, engineering discipline."
          subtitle={aboutContent.headline}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-7 sm:p-9" spotlightColor="rgba(225, 29, 72, 0.16)">
              <div className="space-y-5 text-base leading-relaxed text-slate-300">
                {aboutContent.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5 border-t border-white/[0.08] pt-6">
                {['Problem Solving', 'Full-Stack Web', 'Clean Architecture', 'Continuous Learning'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-lg border border-rose-400/15 bg-rose-500/[0.05] px-3 py-1 font-mono text-xs text-rose-100/90"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Statistics Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {stats.map((stat, idx) => {
              const Icon = statIcons[stat.id] || Code2;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard hoverLift className="flex h-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                        {stat.label}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-rose-400/20 bg-gradient-to-br from-rose-500/15 to-red-600/15 text-rose-300">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-6">
                      <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]">
                        <AnimatedStatValue value={stat.value} />
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{stat.detail}</p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
