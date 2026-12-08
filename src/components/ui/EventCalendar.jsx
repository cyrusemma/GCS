import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { allEvents } from "../../data/events"

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

// Month view of school events. Opens on the current month.
export default function EventCalendar() {
  const today = new Date()
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))

  const { cells, monthEvents } = useMemo(() => {
    const year = month.getFullYear()
    const m = month.getMonth()
    const daysInMonth = new Date(year, m + 1, 0).getDate()
    const lead = new Date(year, m, 1).getDay()
    const events = allEvents.filter((e) => e.dateObj.getFullYear() === year && e.dateObj.getMonth() === m)
    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const date = new Date(year, m, i + 1)
      return { day: i + 1, date, events: events.filter((e) => sameDay(e.dateObj, date)) }
    })
    return { cells: [...Array(lead).fill(null), ...days], monthEvents: events }
  }, [month])

  const label = month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })
  const shift = (n) => setMonth((d) => new Date(d.getFullYear(), d.getMonth() + n, 1))
  const dotColor = (e) => (e.label === "PTA General Meeting" ? "bg-crown-blue" : "bg-crown-gold")

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-5">
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => shift(-1)}
          aria-label="Previous month"
          className="h-9 w-9 rounded-full flex items-center justify-center text-crown-blue dark:text-crown-gold-light hover:bg-crown-gold/15"
        >
          <ChevronLeft size={18} />
        </button>
        <h3 className="font-poppins font-semibold text-crown-blue dark:text-crown-gold-light" aria-live="polite">
          {label}
        </h3>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Next month"
          className="h-9 w-9 rounded-full flex items-center justify-center text-crown-blue dark:text-crown-gold-light hover:bg-crown-gold/15"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-gray-500 dark:text-slate-400 mb-2" aria-hidden="true">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell, i) =>
          cell ? (
            <div
              key={i}
              title={cell.events.map((e) => e.label).join(", ") || undefined}
              aria-label={`${cell.date.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}${
                cell.events.length ? `: ${cell.events.map((e) => e.label).join(", ")}` : ""
              }`}
              className={`relative aspect-square rounded-lg flex items-center justify-center text-sm ${
                cell.events.length
                  ? "font-semibold text-crown-blue dark:text-crown-gold-light bg-crown-white dark:bg-slate-900"
                  : "text-gray-700 dark:text-slate-300"
              } ${sameDay(cell.date, today) ? "ring-2 ring-crown-gold" : ""}`}
            >
              {cell.day}
              {cell.events.length > 0 && (
                <span className={`absolute bottom-1.5 h-1.5 w-1.5 rounded-full ${dotColor(cell.events[0])}`} />
              )}
            </div>
          ) : (
            <div key={i} aria-hidden="true" />
          )
        )}
      </div>

      <div className="flex flex-wrap gap-4 mt-5 text-xs text-gray-600 dark:text-slate-300">
        {monthEvents.length ? (
          monthEvents.map((e) => (
            <span key={`${e.label}-${e.date}`} className="flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${dotColor(e)}`} />
              {e.date} — {e.label}
            </span>
          ))
        ) : (
          <span>No school events this month.</span>
        )}
      </div>
      <p className="mt-3 text-[11px] text-gray-500 dark:text-slate-400">
        Dates are provisional — please confirm with the school office.
      </p>
    </div>
  )
}
