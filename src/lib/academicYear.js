// Academic-year helpers so dates on the site roll forward on their own.
//
// Term dates follow the weekday pattern of the school's 2024/2025 calendar
// (e.g. school reopens on the 2nd Monday of September). They are an estimate:
// if the school publishes different dates, override them in TERM_OVERRIDES.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const MON = 1
const FRI = 5
const SAT = 6

// Optional exact dates by academic start year, e.g.
// { 2026: { "First Term": { "School Reopens": "2026-09-14" } } }
export const TERM_OVERRIDES = {}

// nth weekday of a month (n = -1 for the last one). month is 0-based.
function nthWeekday(year, month, weekday, n) {
  if (n === -1) {
    const d = new Date(year, month + 1, 0)
    while (d.getDay() !== weekday) d.setDate(d.getDate() - 1)
    return d
  }
  const d = new Date(year, month, 1)
  while (d.getDay() !== weekday) d.setDate(d.getDate() + 1)
  d.setDate(d.getDate() + (n - 1) * 7)
  return d
}

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const shortDate = (d) => `${MONTHS[d.getMonth()]} ${d.getDate()}`
export const longDate = (d) =>
  d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
const fullDate = (d) => d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })

// The academic year starts in September; from August we show the coming year.
export function academicStartYear(today = new Date()) {
  return today.getMonth() >= 7 ? today.getFullYear() : today.getFullYear() - 1
}

export const yearLabel = (startYear) => `${startYear}/${startYear + 1}`

export function academicYearLabel(today = new Date()) {
  return yearLabel(academicStartYear(today))
}

// Admissions run for the current year until the third term (April), then
// switch to the following academic year.
export function admissionsYearLabel(today = new Date()) {
  const shifted = new Date(today.getFullYear(), today.getMonth() + 4, 1)
  return yearLabel(academicStartYear(shifted))
}

const EVENT_INFO = {
  "School Reopens": { description: "Pupils return to school for the new term.", location: "Schoolwide" },
  "Mid-Term Break": { description: "A short break for pupils to rest and review.", location: "Schoolwide" },
  "End of Term Exams Begin": { description: "End of term examinations begin for all classes from KG to JHS.", location: "All Classrooms" },
  "School Closes": { description: "School closes for the term break.", location: "Schoolwide" },
  "PTA General Meeting": { description: "Termly meeting of the Parent-Teacher Association, 9:00am. All parents are welcome.", location: "Main Hall" },
  "Speech & Prize Giving Day": { description: "Celebrating academic excellence, talent, and good conduct across the school.", location: "School Assembly Grounds" },
  "JHS 3 Graduation Ceremony": { description: "A proud send-off for our graduating Junior High School pupils.", location: "Main Hall" },
}

export function buildCalendar(startYear) {
  const y = startYear
  const n = y + 1
  const yearEnd = nthWeekday(n, 6, FRI, 4)
  const graduation = new Date(yearEnd.getFullYear(), yearEnd.getMonth(), yearEnd.getDate() - 3)
  const terms = [
    {
      name: "First Term",
      color: "blue",
      events: [
        ["School Reopens", nthWeekday(y, 8, MON, 2)],
        ["Mid-Term Break", nthWeekday(y, 9, MON, 2)],
        ["PTA General Meeting", nthWeekday(y, 10, SAT, 2)],
        ["End of Term Exams Begin", nthWeekday(y, 10, MON, -1)],
        ["School Closes", nthWeekday(y, 11, FRI, 2)],
      ],
    },
    {
      name: "Second Term",
      color: "gold",
      events: [
        ["School Reopens", nthWeekday(n, 0, MON, 2)],
        ["Mid-Term Break", nthWeekday(n, 1, MON, 3)],
        ["PTA General Meeting", nthWeekday(n, 2, SAT, 2)],
        ["End of Term Exams Begin", nthWeekday(n, 2, FRI, 4)],
        ["School Closes", nthWeekday(n, 3, FRI, 2)],
      ],
    },
    {
      name: "Third Term",
      color: "green",
      events: [
        ["School Reopens", nthWeekday(n, 3, MON, -1)],
        ["Mid-Term Break", nthWeekday(n, 5, MON, 1)],
        ["PTA General Meeting", nthWeekday(n, 5, SAT, 2)],
        ["End of Term Exams Begin", nthWeekday(n, 6, MON, 1)],
        ["Speech & Prize Giving Day", nthWeekday(n, 6, FRI, 3)],
        ["JHS 3 Graduation Ceremony", graduation],
        ["School Closes", yearEnd],
      ],
    },
  ]

  return {
    year: yearLabel(y),
    terms: terms.map((term) => {
      const overrides = TERM_OVERRIDES[y]?.[term.name] || {}
      const events = term.events
        .map(([label, d]) => {
          const date = overrides[label] ? new Date(`${overrides[label]}T00:00:00`) : d
          return { label, dateObj: date, date: shortDate(date), ...EVENT_INFO[label] }
        })
        .sort((a, b) => a.dateObj - b.dateObj)
      const startObj = events[0].dateObj
      const endObj = events[events.length - 1].dateObj
      return { ...term, events, startObj, endObj, start: fullDate(startObj), end: fullDate(endObj) }
    }),
  }
}

export function getSchoolCalendar(today = new Date()) {
  const now = startOfDay(today)
  const startYear = academicStartYear(now)
  const calendar = buildCalendar(startYear)
  const next = buildCalendar(startYear + 1)

  // Current term, or the next one to start if we're between terms.
  const current =
    calendar.terms.find((t) => now >= t.startObj && now <= t.endObj) ||
    [...calendar.terms, ...next.terms].find((t) => t.startObj > now)

  const allEvents = [...calendar.terms, ...next.terms].flatMap((t) =>
    t.events.map((e) => ({ ...e, term: t.name }))
  )
  const upcoming = allEvents.filter((e) => e.dateObj >= now)
  const nextPta = upcoming.find((e) => e.label === "PTA General Meeting")

  return {
    calendar,
    currentTermName: current?.name,
    isTermInProgress: Boolean(calendar.terms.find((t) => now >= t.startObj && now <= t.endObj)),
    upcomingEvents: upcoming.slice(0, 5),
    allEvents,
    nextPta,
  }
}
