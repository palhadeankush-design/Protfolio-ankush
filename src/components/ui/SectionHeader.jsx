import { motion } from 'framer-motion';

export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-2xl"
    >
      <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-rose-400/20 bg-rose-500/[0.06] px-3.5 py-1 text-xs font-medium tracking-wider text-rose-200 uppercase">
        <span className="font-mono text-rose-400">{index}</span>
        <span className="h-1 w-1 rounded-full bg-rose-400/50" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  );
}
