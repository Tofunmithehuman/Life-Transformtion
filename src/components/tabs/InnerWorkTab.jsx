import { motion } from "framer-motion";

const SECTIONS = [
  {
    title: "Speaking & listening",
    icon: "◎",
    notes: [
      "Before you speak, pause 2 seconds. Ask: is this necessary? Is this kind? Is this true? Most of what we regret fails at least one of those.",
      'In heavy conversations, your job is to understand — not to respond. Repeat back what you heard before adding your own thoughts. "So what I\'m hearing is..." This one habit will change how people experience you.',
      "Saying irrelevant things usually comes from anxiety in silence. Practice sitting in silence. It is not awkward — it is mature.",
    ],
  },
  {
    title: "Keeping goals private",
    icon: "◉",
    notes: [
      "Telling people your goals gives your brain a reward hit as if you already achieved them — which kills motivation. Silence is your competitive advantage. Let results speak. One person max knows about any goal until it's done.",
    ],
  },
  {
    title: "Stopping empty promises",
    icon: "◈",
    notes: [
      'This habit comes from wanting to be liked in the moment. The fix: replace "I will do X" with "I\'ll try to do X" or "Let me think about that." Honesty builds more trust than promises.',
      'Before committing to anything, ask: "Would I still do this tomorrow at 7am?" If no — don\'t say yes today.',
    ],
  },
  {
    title: "Rewiring your brain",
    icon: "◇",
    notes: [
      "Every time you catch yourself about to do an old behavior and choose differently, you weaken the old pathway and strengthen the new one. It takes ~66 days of consistent repetition for a new behavior to feel automatic — not 21. Be patient.",
      "Journal every night. Ask: what did I do well today? What would I change? Where did I slip? This self-audit is the most powerful rewiring tool that exists.",
    ],
  },
  {
    title: "Quitting smoking",
    icon: "◌",
    notes: [
      "Nicotine cravings last 3–5 minutes. Your only job is to survive those 5 minutes without giving in. Do 10 push-ups, drink cold water, go outside. The craving always passes. Track your streak daily — that number becomes something you don't want to lose.",
    ],
  },
];

function Note({ text, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.045, duration: 0.3, ease: "easeOut" }}
      className="text-[13.5px] sm:text-sm text-[#b4b4be] leading-relaxed font-body bg-surface border border-border rounded-3xl px-5 py-4"
    >
      {text}
    </motion.div>
  );
}

export default function InnerWorkTab() {
  let noteIndex = 0;

  return (
    <div className="flex flex-col gap-10">
      {/* Quote */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative pl-5 border-l-2 border-accent py-1"
      >
        <p className="text-sm sm:text-[15px] italic text-[#c0c0ca] leading-[1.8] font-body">
          "Between stimulus and response there is a space. In that space is our
          power to choose our response."
        </p>
        <p className="text-xs text-muted mt-2 font-body">— Viktor Frankl</p>
      </motion.div>

      {/* Sections */}
      {SECTIONS.map((section, si) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: si * 0.06, duration: 0.32 }}
          className="flex flex-col gap-4"
        >
          {/* Section header */}
          <div className="flex items-center gap-3">
            <span className="text-accent text-sm leading-none shrink-0">
              {section.icon}
            </span>
            <p className="text-xs font-display font-semibold tracking-widest uppercase text-[#888896]">
              {section.title}
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Notes */}
          <div className="flex flex-col gap-3 pl-1">
            {section.notes.map((note) => (
              <Note key={note.slice(0, 24)} text={note} index={noteIndex++} />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
