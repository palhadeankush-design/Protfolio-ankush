import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, FolderPlus, Github, Sparkles } from 'lucide-react';
import { projectsData } from '../../data/portfolioData';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

export default function Projects() {
  const featuredProject = projectsData.find((p) => p.featured);
  const additionalProjects = projectsData.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Projects built with craft & intention."
          subtitle="Featuring Wanderlust alongside modular slots ready for upcoming software engineering builds."
        />

        {/* Featured Project Showcase */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8"
          >
            <SpotlightCard
              hoverLift
              className="overflow-hidden p-0"
              spotlightColor="rgba(244, 63, 94, 0.18)"
            >
              <div className="grid items-stretch lg:grid-cols-12">
                {/* Preview Image */}
                <div className="relative overflow-hidden border-b border-white/10 bg-[#0b0608] lg:col-span-6 lg:border-r lg:border-b-0">
                  <img
                    src={featuredProject.image}
                    alt={`${featuredProject.title} web development project showcase`}
                    loading="lazy"
                    className="h-full min-h-[260px] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#070508]/65 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-rose-400/35 bg-[#0e070a]/85 px-3.5 py-1 text-xs font-medium text-rose-100 backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-rose-400" />
                    {featuredProject.badge}
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs tracking-wider text-rose-300 uppercase">
                        01 / {featuredProject.category}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                      {featuredProject.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-slate-300">
                      {featuredProject.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-slate-400">
                      {featuredProject.highlights.map((item, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-rose-400 to-red-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {featuredProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-rose-400/15 bg-rose-500/[0.06] px-3 py-1 font-mono text-xs text-rose-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
                    <motion.a
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-rose-400/35 bg-gradient-to-r from-rose-500/20 to-red-600/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-rose-400/75 hover:shadow-[0_0_24px_-4px_rgba(244,63,94,0.5)]"
                    >
                      <Github className="h-4 w-4 text-rose-300" />
                      {featuredProject.githubLabel}
                      <ArrowUpRight className="h-4 w-4 text-slate-200" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Editable Future Project Slots */}
        <div className="grid gap-6 md:grid-cols-2">
          {additionalProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                hoverLift
                className="flex h-full flex-col justify-between p-7"
                spotlightColor="rgba(225, 29, 72, 0.14)"
              >
                <div>
                  {/* Wireframe / Placeholder Preview Header */}
                  <div className="relative mb-6 flex h-44 items-center justify-center overflow-hidden rounded-xl border border-dashed border-rose-400/20 bg-gradient-to-br from-[#12090d] to-[#080507]">
                    <div className="bg-grid-subtle absolute inset-0 opacity-60" />
                    <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-400/20 bg-rose-500/10 text-rose-300">
                        {project.isPlaceholder ? (
                          <FolderPlus className="h-5 w-5" />
                        ) : (
                          <Code2 className="h-5 w-5" />
                        )}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {project.isPlaceholder ? 'Future Project Slot' : project.category}
                      </span>
                    </div>
                    <span className="absolute top-3 right-3 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-wider text-slate-300 uppercase">
                      {project.badge}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-wider text-rose-300/90 uppercase">
                      0{idx + 2} / {project.category}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {project.highlights?.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-xs text-slate-400">
                      {project.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-rose-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-white/[0.08] pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-rose-300"
                  >
                    <Github className="h-4 w-4" />
                    <span>{project.githubLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
