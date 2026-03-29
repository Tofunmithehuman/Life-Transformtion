import { motion } from "framer-motion";

export default function HabitRow({ id, label, done, streak, onToggle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.035, duration: 0.28, ease: "easeOut" }}
      onClick={() => onToggle(id)}
      className={`
        group flex items-center gap-4 px-5 py-5 sm:py-6 rounded-3xl border
        cursor-pointer transition-all duration-200 select-none active:scale-[0.98]
        ${
          done
            ? "bg-amber-500/8 border-amber-500/25"
            : "bg-card border-border hover:border-subtle hover:bg-surface"
        }
      `}
    >
      {/* Checkbox */}
      <motion.div
        animate={done ? { scale: [1, 1.3, 1] } : { scale: 1 }}
        transition={{ duration: 0.22 }}
        className={`
          w-6 h-6 rounded-2xl border-2 shrink-0 flex items-center justify-center transition-all
          ${
            done
              ? "bg-accent border-accent"
              : "border-muted group-hover:border-accent/60"
          }
        `}
      >
        {done && (
          <motion.svg
            width="14"
            height="10"
            viewBox="0 0 14 10"
            fill="none"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <path
              d="M1.5 5L5 8.5L12.5 1.5"
              stroke="#0c0c0e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        )}
      </motion.div>

      {/* Label */}
      <span
        className={`flex-1 text-[15px] sm:text-base leading-tight font-body transition-all ${
          done ? "line-through text-muted" : "text-[#e0e0e6]"
        }`}
      >
        {label}
      </span>

      {/* Streak badge */}
      {streak > 1 && (
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          className="shrink-0 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-2xl font-body tabular-nums"
        >
          {streak}d 🔥
        </motion.span>
      )}
    </motion.div>
  );
}
