import { motion } from "framer-motion";
import HabitRow from "../HabitRow";
import StatCard from "../StatCard";

const HABIT_GROUPS = [
  {
    label: "Spiritual",
    habits: [{ id: "god", label: "Prayer / devotion time" }],
  },
  {
    label: "Physical",
    habits: [
      { id: "gym", label: "Hit the gym" },
      { id: "smoke", label: "No smoking today" },
      { id: "sleep", label: "Woke up early & slept on time" },
    ],
  },
  {
    label: "Skills",
    habits: [
      { id: "code", label: "Fullstack course — 1+ lesson" },
      { id: "music", label: "Music practice (guitar / bass / keys)" },
      { id: "comm", label: "Communication practice" },
    ],
  },
  {
    label: "Inner work",
    habits: [
      { id: "gentle", label: "Spoke gently & listened first" },
      { id: "silence", label: "Kept goals & wins to myself" },
      { id: "honest", label: "Only said what I actually meant" },
    ],
  },
];

const ALL_HABITS = HABIT_GROUPS.flatMap((g) => g.habits);
const TOTAL = ALL_HABITS.length;

export default function TodayTab({ habits, streaks, onToggle, onReset }) {
  const done = ALL_HABITS.filter((h) => habits[h.id]).length;
  const pct = Math.round((done / TOTAL) * 100);
  const maxStreak = Math.max(
    0,
    ...Object.values(streaks).map((s) => s?.count ?? 0),
  );

  let globalIndex = 0;

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      {/* ── Stats ── */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <StatCard value={done} label="Done today" index={0} />
        <StatCard
          value={`${pct}%`}
          label="Complete"
          index={1}
          highlight={pct === 100}
        />
        <StatCard value={maxStreak} label="Best streak" index={2} />
      </div>

      {/* ── Progress bar ── */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center text-sm">
          <span className="text-muted font-body">Today's progress</span>
          <span className="font-medium tabular-nums text-[#e0e0e6]">
            {done} / {TOTAL}
          </span>
        </div>
        <div className="h-2 bg-surface rounded-3xl overflow-hidden">
          <motion.div
            className="h-full bg-accent rounded-3xl"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
        {pct === 100 && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent text-center text-sm font-medium"
          >
            Perfect day 🎉 Keep the streak alive!
          </motion.p>
        )}
      </div>

      {/* ── Habit groups ── */}
      <div className="flex flex-col gap-8">
        {HABIT_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-3">
            <div className="flex items-center gap-3 px-1">
              <p className="text-xs font-display font-semibold tracking-widest uppercase text-muted">
                {group.label}
              </p>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="flex flex-col gap-2">
              {group.habits.map((habit) => {
                const idx = globalIndex++;
                return (
                  <HabitRow
                    key={habit.id}
                    id={habit.id}
                    label={habit.label}
                    done={!!habits[habit.id]}
                    streak={streaks[habit.id]?.count ?? 0}
                    onToggle={onToggle}
                    index={idx}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* ── Reset ── */}
      <div className="flex justify-end pt-4 border-t border-border">
        <button
          onClick={onReset}
          className="text-sm text-muted hover:text-red-400 transition-colors px-5 py-2 rounded-2xl"
        >
          Reset today's habits
        </button>
      </div>
    </div>
  );
}
