import { motion } from "framer-motion";

export default function StatCard({ value, label, highlight, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.32, ease: "easeOut" }}
      className={`
        rounded-3xl p-5 sm:p-6 flex flex-col gap-2 border
        ${
          highlight
            ? "bg-amber-500/8 border-amber-500/30 animate-pulse-glow"
            : "bg-card border-border"
        }
      `}
    >
      <span
        className={`text-3xl sm:text-4xl font-display font-bold leading-none tabular-nums ${
          highlight ? "text-accent" : "text-[#e8e8ec]"
        }`}
      >
        {value}
      </span>
      <span className="text-xs uppercase tracking-wider text-muted font-body">
        {label}
      </span>
    </motion.div>
  );
}
