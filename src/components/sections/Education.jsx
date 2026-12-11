import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { educationTimeline } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="04"
          eyebrow="Education"
          title="Academic foundation."
          subtitle="Developing strong computer science fundamentals and real-world engineering skills."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Animated Glowing Vertical Timeline Spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-2 bottom-2 left-2 w-px origin-top bg-gradient-to-b from-rose-400 via-red-500/70 to-transparent sm:left-4"
          />

          <div className="space-y-8">
            {educationTimeline.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Timeline Node Dot */}
                <span className="absolute top-8 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border border-rose-400/75 bg-[#070508] shadow-[0_0_16px_rgba(244,63,94,0.85)] sm:-left-[30px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />
                </span>

                <SpotlightCard
                  hoverLift
                  className="p-7 sm:p-9"
                  spotlightColor="rgba(244, 63, 94, 0.15)"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-3 py-1 font-mono text-xs text-rose-200">
                        <GraduationCap className="h-3.5 w-3.5" />
                        <span>{item.period}</span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                        {item.degree}
                      </h3>
                      <p className="mt-1.5 text-lg font-medium text-gradient-accent">
                        {item.institution}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-rose-400" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400 uppercase">
                      <BookOpen className="h-3.5 w-3.5 text-rose-400" />
                      <span>Core Focus Areas</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-rose-400/15 bg-rose-500/[0.05] px-3 py-1.5 text-xs font-medium text-rose-100/90 transition hover:border-rose-400/40"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
