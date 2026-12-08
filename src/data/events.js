import { getSchoolCalendar, admissionsYearLabel, longDate } from "../lib/academicYear"

// Everything here is worked out from today's date, so it never goes stale.
// To set exact term dates, edit TERM_OVERRIDES in src/lib/academicYear.js.
const school = getSchoolCalendar()

export const academicCalendar = school.calendar

// The term currently in progress, or the next one if we're on a break.
export const currentTermName = school.currentTermName
export const isTermInProgress = school.isTermInProgress

// Upcoming events for the home page timeline preview.
export const upcomingEvents = school.upcomingEvents.map((e) => ({
  date: e.date,
  name: e.label,
  description: e.description,
  location: e.location,
}))

// Every dated event this year and next (used by the News page calendar).
export const allEvents = school.allEvents

export const nextPtaMeeting = school.nextPta
  ? `${longDate(school.nextPta.dateObj)}, 9:00am, Main Hall`
  : "To be announced"

// Pinned notices for the news page notice board.
export const announcements = [
  {
    title: `${currentTermName} Fees Due`,
    body: `Kindly settle all outstanding ${currentTermName.toLowerCase()} fees before the start of end-of-term examinations.`,
    urgent: true,
  },
  {
    title: "PTA General Meeting",
    body: school.nextPta
      ? `The next PTA meeting holds on ${longDate(school.nextPta.dateObj)} at 9:00am in the main hall. All parents are encouraged to attend.`
      : "The date of the next PTA meeting will be announced soon.",
    urgent: false,
  },
  {
    title: `Admissions Open for ${admissionsYearLabel()}`,
    body: "Applications are now open. Limited spaces available per class — apply early.",
    urgent: true,
  },
  {
    title: "Uniform Reminder",
    body: "Pupils are reminded to wear the complete and correct school uniform daily. PE kit on Wednesdays only.",
    urgent: false,
  },
]
