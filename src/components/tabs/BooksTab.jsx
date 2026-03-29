import { motion } from "framer-motion";

const BOOKS = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    tag: "Habits & consistency",
    tagColor: "text-green-400 bg-green-500/10 border-green-500/15",
    why: "Start here. This is the manual for everything you're trying to do. It explains exactly why you've been inconsistent and shows you how to build systems that make good behavior almost automatic.",
    priority: true,
  },
  {
    title: "Can't Hurt Me",
    author: "David Goggins",
    tag: "Discipline",
    tagColor: "text-red-400 bg-red-500/10 border-red-500/15",
    why: "For the gym, the laziness, and the smoking. Goggins rebuilt himself from zero through sheer refusal to stay comfortable. Raw, honest, and hard to read without wanting to change.",
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    tag: "Inner work",
    tagColor: "text-purple-400 bg-purple-500/10 border-purple-500/15",
    why: "For speaking gently, listening more, and keeping your ego quiet. Private notes a Roman emperor wrote to himself — never meant to be published. Every page is about mastering the self.",
  },
  {
    title: "How to Win Friends and Influence People",
    author: "Dale Carnegie",
    tag: "Communication",
    tagColor: "text-blue-400 bg-blue-500/10 border-blue-500/15",
    why: "The definitive book on human communication. Teaches you how to listen, how to make people feel heard, and how to speak in a way that actually lands. Written in 1936 and still the best on this topic.",
  },
  {
    title: "The Purpose Driven Life",
    author: "Rick Warren",
    tag: "Spiritual",
    tagColor: "text-amber-400 bg-amber-500/10 border-amber-500/15",
    why: 'A structured 40-day journey that answers "why am I here?" Practical, not preachy. Gives your spiritual life a foundation and a daily rhythm.',
  },
  {
    title: "The Power of Habit",
    author: "Charles Duhigg",
    tag: "Brain rewiring",
    tagColor: "text-teal-400 bg-teal-500/10 border-teal-500/15",
    why: 'The science behind why habits form and exactly how to replace them. After Atomic Habits, this is the next best book on the neuroscience of behavior change — and it explains your "wired" feeling precisely.',
  },
  {
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    tag: "Self-awareness",
    tagColor: "text-orange-400 bg-orange-500/10 border-orange-500/15",
    why: "Frankl survived the Holocaust and came out with a philosophy built on purpose and choice. Short, powerful, life-changing. Shifts how you see your suffering and your ability to choose who you become.",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    tag: "Focus",
    tagColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/15",
    why: "For the Fullstack course and music practice — teaches you how to focus without distraction for long stretches. The skill of deep focus is rare and extremely valuable for learning anything at a professional level.",
  },
];

function BookCard({ book, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.055, duration: 0.32, ease: "easeOut" }}
      className={`
        rounded-3xl border p-5 sm:p-6 flex flex-col gap-4
        ${
          book.priority
            ? "bg-amber-500/5 border-amber-500/25"
            : "bg-card border-border"
        }
      `}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5 min-w-0">
          {book.priority && (
            <span className="text-[10px] font-display tracking-[0.12em] uppercase text-amber-400">
              ★ Start here
            </span>
          )}
          <p className="text-[15px] sm:text-base font-display font-semibold text-[#e8e8ec] leading-snug">
            {book.title}
          </p>
          <p className="text-xs text-muted font-body">{book.author}</p>
        </div>
        <span
          className={`
            shrink-0 text-[11px] font-body px-3 py-1 rounded-2xl border whitespace-nowrap
            ${book.tagColor}
          `}
        >
          {book.tag}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Why */}
      <p className="text-[13.5px] leading-relaxed text-[#8c8c9a] font-body">
        {book.why}
      </p>
    </motion.div>
  );
}

export default function BooksTab() {
  return (
    <div className="flex flex-col gap-5">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xs text-muted font-body pb-1"
      >
        8 books chosen specifically for your goals — in recommended reading
        order.
      </motion.p>
      {BOOKS.map((book, i) => (
        <BookCard key={book.title} book={book} index={i} />
      ))}
    </div>
  );
}
