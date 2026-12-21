// Checks on CMS data read from the browser or from a backup file, so a damaged
// copy is refused instead of breaking every page.

// Fields each entry must have for the site to show it.
const REQUIRED = {
  gallery: ["id", "src"],
  spotlight: ["id", "src"],
  leadership: ["name"],
  teachers: ["name", "subject"],
  news: ["id", "title", "category"],
  submissions: ["id"],
}

export const SECTIONS = [...Object.keys(REQUIRED), "schoolInfo"]

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v)
const isText = (v) => typeof v === "string"

function isValidEntry(entry, required) {
  if (!isObject(entry)) return false
  if (required.some((field) => entry[field] == null)) return false
  return Object.entries(entry).every(([field, value]) => {
    if (value == null) return true
    if (field === "alternateSrcs") return Array.isArray(value) && value.every(isText)
    if (field === "id" || field === "year") return isText(value) || typeof value === "number"
    return isText(value)
  })
}

// Splits raw data into the sections that are safe to use and the names of
// those that are not. Unknown sections are ignored.
export function checkSavedData(raw) {
  const valid = {}
  const invalid = []
  if (!isObject(raw)) return { valid, invalid }
  for (const section of SECTIONS) {
    if (!(section in raw)) continue
    const value = raw[section]
    const ok =
      section === "schoolInfo"
        ? isObject(value) && Object.values(value).every(isText)
        : Array.isArray(value) && value.every((entry) => isValidEntry(entry, REQUIRED[section]))
    if (ok) valid[section] = value
    else invalid.push(section)
  }
  return { valid, invalid }
}
