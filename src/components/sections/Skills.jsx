import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Layout,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

const categoryIcons = {
  Layout,
  Server,
  Database,
  Code2,
  Wrench,
  Sparkles,
};

const techIcons = {
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Code2,
  'React.js': Layers,
  'Node.js': Server,
  'Express.js': Globe,
  MongoDB: Database,
  MySQL: Database,
  Java: Cpu,
  Python: Terminal,
  Git: GitBranch,
  GitHub: Github,
  'VS Code': Code2,
  'Cloud Computing': Cloud,
  'Machine Learning': Sparkles,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="02"
            eyebrow="Tech Stack"
            title="Tools & technologies I build with."
            subtitle="Structured across frontend, backend, databases, core languages, and emerging domains."
          />

          {/* Interactive Category Filter */}
          <div className="mb-12 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                selectedCategory === 'all'
                  ? 'border border-rose-400/55 bg-rose-500/20 text-white shadow-[0_0_20px_-5px_rgba(244,63,94,0.45)]'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-rose-400/30 hover:text-white'
              }`}
            >
              All Domains
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                  selectedCategory === cat.id
                    ? 'border border-red-400/55 bg-red-500/20 text-white shadow-[0_0_20px_-5px_rgba(239,68,68,0.45)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-rose-400/30 hover:text-white'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Category Grid with proper AnimatePresence layout handling */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((group, idx) => {
              const CategoryIcon = categoryIcons[group.iconName] || Code2;
              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard
                    hoverLift
                    className="flex h-full flex-col p-6"
                    spotlightColor="rgba(244, 63, 94, 0.16)"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-[11px] tracking-wider text-rose-300/95 uppercase">
                          0{skillCategories.findIndex((c) => c.id === group.id) + 1} / {group.category}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-semibold text-white">
                          {group.category}
                        </h3>
                      </div>
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-300/15 bg-gradient-to-br ${group.accent} text-white`}
                      >
                        <CategoryIcon className="h-5 w-5" />
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {group.description}
                    </p>

                    {/* Tech Skill Pills */}
                    <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {group.items.map((skill) => {
                        const SkillIcon = techIcons[skill.name] || Code2;
                        return (
                          <motion.div
                            key={skill.name}
                            whileHover={{ y: -2, scale: 1.02 }}
                            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                            className="group/item flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 transition-colors duration-200 hover:border-rose-400/40 hover:bg-rose-500/[0.08]"
                          >
                            <SkillIcon className="h-4 w-4 shrink-0 text-rose-400 transition-colors group-hover/item:text-rose-200" />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-slate-100">
                                {skill.name}
                              </p>
                              <p className="truncate font-mono text-[10px] text-slate-500">
                                {skill.tag}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
