import "./App.css";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useHabits } from "./hooks/useHabits";
import TodayTab from "./components/tabs/TodayTab";
import InnerWorkTab from "./components/tabs/InnerWorkTab";
import BooksTab from "./components/tabs/BooksTab";

const TABS = [
  { id: "today", label: "Today" },
  { id: "inner", label: "Inner work" },
  { id: "books", label: "Books" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("today");
  const { habits, streaks, loading, error, toggle, reset } = useHabits();

  return (
    <div className="min-h-dvh bg-bg text-[#e8e8ec] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-bg/95 backdrop-blur-md border-b border-border">
        <div className="w-full max-w-xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex items-center justify-between pt-6 sm:pt-8 pb-4"
          >
            <div className="flex items-baseline gap-1">
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
                Life Tracker
              </h1>
              <span className="text-accent text-3xl leading-none">.</span>
            </div>
            <span className="text-xs sm:text-sm text-muted font-body bg-surface border border-border rounded-3xl px-4 py-1.5">
              {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
            </span>
          </motion.div>

          {/* Tab bar */}
          <div className="flex -mb-px">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 sm:flex-none px-6 py-4 text-sm font-medium transition-all ${
                  activeTab === tab.id ? "text-[#e8e8ec]" : "text-muted hover:text-[#a0a0aa]"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 w-full">
        <div className="w-full max-w-xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-12">
          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mb-6">
                <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-2xl px-5 py-4">
                  ⚠ Could not reach server — check your connection or start the backend.
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {!loading && (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {activeTab === "today" && <TodayTab habits={habits} streaks={streaks} onToggle={toggle} onReset={reset} />}
                {activeTab === "inner" && <InnerWorkTab />}
                {activeTab === "books" && <BooksTab />}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-auto">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <p className="text-center text-sm text-muted font-body tracking-wide">
            Little progress every day beats inconsistency every time.
          </p>
        </div>
      </footer>
    </div>
  );
}