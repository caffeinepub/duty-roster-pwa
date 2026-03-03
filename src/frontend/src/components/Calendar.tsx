import { getHoliday } from "@/utils/holidays";
import { getDutyType } from "@/utils/roster";
import {
  ChevronLeft,
  ChevronRight,
  Coffee,
  Moon,
  Star,
  Sun,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";

interface CalendarProps {
  onSelectDate: (date: Date) => void;
}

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

const DAY_HEADERS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDutyIcon(duty: ReturnType<typeof getDutyType>) {
  switch (duty) {
    case "night":
      return <Moon className="h-2.5 w-2.5 inline-block ml-0.5 opacity-80" />;
    case "morning":
      return <Sun className="h-2.5 w-2.5 inline-block ml-0.5 opacity-80" />;
    case "off":
      return <Coffee className="h-2.5 w-2.5 inline-block ml-0.5 opacity-60" />;
    default:
      return null;
  }
}

function getDutyCellStyle(duty: ReturnType<typeof getDutyType>): string {
  switch (duty) {
    case "night":
      return "bg-[oklch(0.33_0.15_277)] text-white hover:bg-[oklch(0.28_0.15_277)]";
    case "morning":
      return "bg-[oklch(0.87_0.09_264)] text-[oklch(0.25_0.12_277)] hover:bg-[oklch(0.83_0.1_264)]";
    case "off":
      return "bg-[oklch(0.93_0.005_264)] text-[oklch(0.45_0.02_264)] hover:bg-[oklch(0.89_0.01_264)]";
    default:
      return "hover:bg-muted";
  }
}

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  duty: ReturnType<typeof getDutyType>;
  holiday: string | undefined;
}

function buildCalendarDays(year: number, month: number): CalendarDay[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDow = firstDay.getDay(); // 0=Sun

  const days: CalendarDay[] = [];

  // Previous month padding
  for (let i = startDow - 1; i >= 0; i--) {
    const d = new Date(year, month, -i);
    d.setHours(0, 0, 0, 0);
    days.push({
      date: d,
      isCurrentMonth: false,
      isToday: d.getTime() === today.getTime(),
      duty: getDutyType(d),
      holiday: getHoliday(d),
    });
  }

  // Current month
  for (let day = 1; day <= lastDay.getDate(); day++) {
    const d = new Date(year, month, day);
    d.setHours(0, 0, 0, 0);
    days.push({
      date: d,
      isCurrentMonth: true,
      isToday: d.getTime() === today.getTime(),
      duty: getDutyType(d),
      holiday: getHoliday(d),
    });
  }

  // Next month padding to fill grid
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    const d = new Date(year, month + 1, i);
    d.setHours(0, 0, 0, 0);
    days.push({
      date: d,
      isCurrentMonth: false,
      isToday: d.getTime() === today.getTime(),
      duty: getDutyType(d),
      holiday: getHoliday(d),
    });
  }

  return days;
}

export function Calendar({ onSelectDate }: CalendarProps) {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [direction, setDirection] = useState<1 | -1>(1);
  const [animKey, setAnimKey] = useState(0);

  // Touch swipe state
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const goToPrevMonth = useCallback(() => {
    setDirection(-1);
    setAnimKey((k) => k + 1);
    setCurrentMonth((m) => {
      if (m === 0) {
        setCurrentYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setDirection(1);
    setAnimKey((k) => k + 1);
    setCurrentMonth((m) => {
      if (m === 11) {
        setCurrentYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  }, []);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      if (dx < 0) goToNextMonth();
      else goToPrevMonth();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  }

  const days = buildCalendarDays(currentYear, currentMonth);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : 40,
      opacity: 0,
    }),
  };

  return (
    <div className="flex flex-col h-full">
      {/* Month/Year header */}
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <button
          type="button"
          onClick={goToPrevMonth}
          className="p-2 rounded-xl hover:bg-primary/10 text-primary transition-all active:scale-95"
          aria-label="Previous month"
          data-ocid="calendar.prev_button"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <motion.div
          key={`header-${currentYear}-${currentMonth}`}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground leading-none">
            {MONTH_NAMES[currentMonth]}
          </h2>
          <p className="text-sm text-muted-foreground font-medium mt-0.5">
            {currentYear}
          </p>
        </motion.div>

        <button
          type="button"
          onClick={goToNextMonth}
          className="p-2 rounded-xl hover:bg-primary/10 text-primary transition-all active:scale-95"
          aria-label="Next month"
          data-ocid="calendar.next_button"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 px-2 sm:px-4 mb-1">
        {DAY_HEADERS.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-semibold text-muted-foreground py-2 uppercase tracking-wide"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div
        className="flex-1 overflow-hidden px-2 sm:px-4 pb-4 swipe-container"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={animKey}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-7 gap-1"
          >
            {days.map((day, idx) => {
              const dutyStyle = getDutyCellStyle(day.duty);
              const isOtherMonth = !day.isCurrentMonth;

              return (
                <button
                  type="button"
                  key={`${day.date.toISOString()}-${idx}`}
                  onClick={() => onSelectDate(day.date)}
                  className={`
                    relative flex flex-col items-center justify-start
                    rounded-xl sm:rounded-2xl p-1 sm:p-1.5
                    min-h-[52px] sm:min-h-[64px]
                    transition-all duration-150 active:scale-95
                    ${isOtherMonth ? "opacity-30" : ""}
                    ${dutyStyle}
                    ${day.isToday ? "ring-2 ring-primary ring-offset-1 ring-offset-background font-bold shadow-sm" : ""}
                  `}
                  aria-label={`${day.date.toDateString()}${day.duty !== "none" ? ` - ${day.duty}` : ""}${day.holiday ? ` - ${day.holiday}` : ""}`}
                  data-ocid={`calendar.day.${idx + 1}`}
                >
                  {/* Date number */}
                  <span className="text-xs sm:text-sm font-semibold leading-none mt-1">
                    {day.date.getDate()}
                  </span>

                  {/* Duty icon */}
                  <span className="mt-1">{getDutyIcon(day.duty)}</span>

                  {/* Holiday star */}
                  {day.holiday && (
                    <span className="absolute top-0.5 right-0.5">
                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-500" />
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-3 border-t border-border">
        <LegendItem
          color="duty-night"
          label="Night"
          icon={<Moon className="h-3 w-3" />}
        />
        <LegendItem
          color="duty-morning"
          label="Morning"
          icon={<Sun className="h-3 w-3" />}
        />
        <LegendItem
          color="duty-off"
          label="Off"
          icon={<Coffee className="h-3 w-3" />}
        />
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
          <span>Holiday</span>
        </div>
      </div>
    </div>
  );
}

function LegendItem({
  color,
  label,
  icon,
}: {
  color: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${color}`}
      >
        {icon}
        {label}
      </span>
    </div>
  );
}
