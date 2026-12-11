import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, visible, onClose }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-xl border border-rose-400/30 bg-[#120a0e]/95 px-4 py-3 text-sm text-slate-100 shadow-2xl shadow-rose-950/60 backdrop-blur-xl"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{message}</span>
          <button
            type="button"
            onClick={onClose}
            className="ml-1 cursor-pointer rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
