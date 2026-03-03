import { Toaster } from "@/components/ui/sonner";
import { Plane } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Calendar } from "./components/Calendar";
import { DayDetail } from "./components/DayDetail";

// Register service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // SW registration failed — app still works
    });
  });
}

export default function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  function handleSelectDate(date: Date) {
    setSelectedDate(date);
  }

  function handleCloseDetail() {
    setSelectedDate(null);
  }

  return (
    <div className="min-h-screen indigo-mesh flex flex-col">
      <Toaster position="top-center" />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-primary text-primary-foreground shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-3 sm:py-4 flex items-center gap-3">
          {/* Logo */}
          <motion.div
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/10"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", delay: 0.1 }}
          >
            <Plane className="h-5 w-5 text-white" />
          </motion.div>

          <motion.div
            initial={{ x: -12, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <h1 className="text-lg font-display font-bold leading-none tracking-tight">
              Duty Roster
            </h1>
            <p className="text-xs text-white/60 mt-0.5 font-medium">
              IndiGo Airlines
            </p>
          </motion.div>

          {/* Today button */}
          <motion.button
            onClick={() => handleSelectDate(new Date())}
            className="ml-auto text-xs font-semibold px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Today
          </motion.button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-2 sm:px-4 py-4 sm:py-6">
        <motion.div
          className="bg-card rounded-2xl sm:rounded-3xl shadow-lg border border-border overflow-hidden"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: isVisible ? 0 : 20, opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <Calendar onSelectDate={handleSelectDate} />
        </motion.div>

        {/* Duty summary strip */}
        <motion.div
          className="mt-4 grid grid-cols-3 gap-3"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: isVisible ? 0 : 16, opacity: isVisible ? 1 : 0 }}
          transition={{ delay: 0.25 }}
        >
          <SummaryCard
            label="Night Duty"
            description="2200–0600"
            bgClass="bg-[oklch(0.33_0.15_277)]"
            textClass="text-white"
          />
          <SummaryCard
            label="Morning Duty"
            description="0600–1400"
            bgClass="bg-[oklch(0.87_0.09_264)]"
            textClass="text-[oklch(0.25_0.12_277)]"
          />
          <SummaryCard
            label="Day Off"
            description="Rest"
            bgClass="bg-[oklch(0.93_0.005_264)]"
            textClass="text-[oklch(0.45_0.02_264)]"
          />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 px-4 text-xs text-muted-foreground border-t border-border">
        <span>
          © {new Date().getFullYear()}. Built with{" "}
          <span className="text-red-400">♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-primary transition-colors"
          >
            caffeine.ai
          </a>
        </span>
      </footer>

      {/* Day detail modal */}
      {selectedDate && (
        <DayDetail date={selectedDate} onClose={handleCloseDetail} />
      )}
    </div>
  );
}

function SummaryCard({
  label,
  description,
  bgClass,
  textClass,
}: {
  label: string;
  description: string;
  bgClass: string;
  textClass: string;
}) {
  return (
    <div className={`${bgClass} ${textClass} rounded-xl p-3 sm:p-4`}>
      <p className="text-xs font-semibold opacity-70 uppercase tracking-wide truncate">
        {label}
      </p>
      <p className="text-sm font-bold mt-0.5">{description}</p>
    </div>
  );
}
