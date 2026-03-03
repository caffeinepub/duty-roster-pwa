import { dateToKey, getHoliday } from "@/utils/holidays";
import { getDutyLabel, getDutyType } from "@/utils/roster";
import { Calendar, Coffee, Moon, Sparkles, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { TodoList } from "./TodoList";

interface DayDetailProps {
  date: Date | null;
  onClose: () => void;
}

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function DutyBadge({ duty }: { duty: ReturnType<typeof getDutyType> }) {
  const configs = {
    night: {
      icon: <Moon className="h-3.5 w-3.5" />,
      label: "Night Duty",
      className: "duty-night",
    },
    morning: {
      icon: <Sun className="h-3.5 w-3.5" />,
      label: "Morning Duty",
      className: "duty-morning",
    },
    off: {
      icon: <Coffee className="h-3.5 w-3.5" />,
      label: "Day Off",
      className: "duty-off",
    },
    none: {
      icon: <Calendar className="h-3.5 w-3.5" />,
      label: "No Duty",
      className: "bg-muted text-muted-foreground",
    },
  };

  const config = configs[duty];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${config.className}`}
    >
      {config.icon}
      {config.label}
    </span>
  );
}

export function DayDetail({ date, onClose }: DayDetailProps) {
  if (!date) return null;

  const duty = getDutyType(date);
  const holiday = getHoliday(date);
  const dateKey = dateToKey(date);
  const dayName = DAY_NAMES[date.getDay()];
  const monthName = MONTH_NAMES[date.getMonth()];
  const isToday = (() => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  })();

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
        data-ocid="day_detail.dialog"
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Panel */}
        <motion.div
          className="relative w-full sm:w-[480px] sm:mx-4 bg-background rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drag handle (mobile) */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden">
            <div className="w-10 h-1 bg-border rounded-full" />
          </div>

          {/* Header */}
          <div
            className="relative px-6 pt-4 pb-5"
            style={{
              background:
                duty === "night"
                  ? "oklch(0.33 0.15 277)"
                  : duty === "morning"
                    ? "oklch(0.87 0.09 264)"
                    : duty === "off"
                      ? "oklch(0.93 0.005 264)"
                      : "oklch(0.95 0.02 264)",
            }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-5 p-2 rounded-xl transition-colors hover:bg-black/10"
              aria-label="Close panel"
              data-ocid="day_detail.close_button"
            >
              <X
                className={`h-5 w-5 ${duty === "night" ? "text-white/70" : "text-foreground/60"}`}
              />
            </button>

            {/* Date info */}
            <div className="pr-10">
              <p
                className={`text-xs font-semibold uppercase tracking-widest mb-1 ${
                  duty === "night" ? "text-white/60" : "text-muted-foreground"
                }`}
              >
                {dayName}
              </p>
              <h2
                className={`text-2xl font-display font-bold leading-tight ${
                  duty === "night" ? "text-white" : "text-foreground"
                }`}
              >
                {date.getDate()} {monthName} {date.getFullYear()}
                {isToday && (
                  <span className="ml-2 text-xs font-semibold px-2 py-0.5 bg-primary text-primary-foreground rounded-full align-middle">
                    Today
                  </span>
                )}
              </h2>

              <div className="mt-3">
                <DutyBadge duty={duty} />
              </div>
            </div>
          </div>

          {/* Holiday banner */}
          {holiday && (
            <motion.div
              className="duty-holiday px-6 py-3 flex items-center gap-2"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              <span className="text-sm font-semibold">{holiday}</span>
              <span className="text-xs opacity-70 ml-auto">Public Holiday</span>
            </motion.div>
          )}

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-display font-semibold text-foreground">
                Tasks
              </h3>
              <div className="flex-1 h-px bg-border" />
            </div>
            <TodoList dateKey={dateKey} />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export { getDutyLabel };
