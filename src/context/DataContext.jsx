import { createContext, useContext, useState, useEffect, useMemo } from "react"
import { GALLERY_ITEMS, SPOTLIGHT_STORIES } from "../data/galleryData"
import { leadership as initialLeadership, teachers as initialTeachers } from "../data/staff"
import { news as initialNews } from "../data/news"
import { RETIRED_STOCK_IDS } from "../data/images"
import { SECTIONS, checkSavedData } from "../lib/savedData"

// Holds only the sections edited in /admin on this browser. Everything else
// comes from the site's own files, so visitors always see the latest content.
const STORAGE_KEY = "gcs_cms_data_v2"
// The old format saved a full copy of the site for every visitor, plus the
// details typed into forms. It is no longer read.
const OLD_STORAGE_KEY = "gcs_cms_data_v1"

const defaultSchoolInfo = {
  phone: "024 316 9383",
  altPhone: "020 812 3456",
  email: "info@goldencrownschool.org",
  address: "Lashibi Community 20, Greater Accra, Ghana",
  becePassRate: "94%",
  studentsEnrolled: "450+",
  yearsOfExcellence: "21+",
  motto: "Hard Work and Integrity",
}

const defaultData = {
  gallery: GALLERY_ITEMS,
  spotlight: SPOTLIGHT_STORIES,
  leadership: initialLeadership,
  teachers: initialTeachers,
  news: initialNews,
  schoolInfo: defaultSchoolInfo,
  // Forms are emailed to the school and never stored in the browser. This is
  // only filled by restoring an older backup that contains submissions.
  submissions: [],
}

const DataContext = createContext(null)

// Brings older saved entries up to date with the optimised and current images.
function upgradeSaved(saved) {
  const next = { ...saved }
  const UPGRADED = { "/assets/director.jpg": "/assets/director.webp" }
  if (next.leadership) {
    next.leadership = next.leadership.map((person) => {
      const upgraded = UPGRADED[person.image] ? { ...person, image: UPGRADED[person.image] } : person
      if (upgraded.imagePosition) return upgraded
      const match = initialLeadership.find((p) => p.name === upgraded.name && p.image === upgraded.image)
      return match?.imagePosition ? { ...upgraded, imagePosition: match.imagePosition } : upgraded
    })
  }
  // Swap retired stock photos for today's defaults. Entries the school added
  // itself never match a default, so their photos are untouched.
  const isRetired = (url) => typeof url === "string" && RETIRED_STOCK_IDS.some((id) => url.includes(id))
  const refresh = (key, field, defaults, sameItem) => {
    if (!next[key]) return
    next[key] = next[key].map((item) => {
      const fresh = defaults.find((d) => sameItem(d, item))
      if (!fresh) return item
      const updated = { ...item }
      if (isRetired(item[field])) updated[field] = fresh[field]
      if (Array.isArray(item.alternateSrcs) && item.alternateSrcs.some(isRetired)) {
        updated.alternateSrcs = fresh.alternateSrcs
      }
      return updated
    })
  }
  const byId = (a, b) => a.id === b.id
  const byName = (a, b) => a.name === b.name
  refresh("gallery", "src", GALLERY_ITEMS, byId)
  refresh("spotlight", "src", SPOTLIGHT_STORIES, byId)
  refresh("news", "image", initialNews, byId)
  refresh("leadership", "image", initialLeadership, byName)
  refresh("teachers", "image", initialTeachers, byName)
  return next
}

function loadEdits() {
  try {
    const local = localStorage.getItem(STORAGE_KEY)
    if (!local) return {}
    const { valid, invalid } = checkSavedData(JSON.parse(local))
    if (invalid.length) console.error("Ignored damaged CMS data:", invalid.join(", "))
    return upgradeSaved(valid)
  } catch (err) {
    console.error("Failed to load CMS data from localStorage:", err)
    return {}
  }
}

// Removes form details (names, phones, dates of birth) that the old format
// left on this device. The rest of the old copy is kept, unused.
function removeOldSubmissions() {
  try {
    const old = localStorage.getItem(OLD_STORAGE_KEY)
    if (!old) return
    let stored
    try {
      stored = JSON.parse(old)
    } catch {
      stored = null
    }
    if (stored === null || typeof stored !== "object") {
      localStorage.removeItem(OLD_STORAGE_KEY)
    } else if ("submissions" in stored) {
      // Remove first: a full storage must not stop the details being erased.
      delete stored.submissions
      localStorage.removeItem(OLD_STORAGE_KEY)
      localStorage.setItem(OLD_STORAGE_KEY, JSON.stringify(stored))
    }
  } catch {
    /* storage blocked */
  }
}

const withDefaults = (edits) => ({
  ...defaultData,
  ...edits,
  schoolInfo: { ...defaultSchoolInfo, ...edits.schoolInfo },
})

export function DataProvider({ children }) {
  const [edits, setEdits] = useState(loadEdits)
  const data = useMemo(() => withDefaults(edits), [edits])

  // Applies a change to the full data, keeping only the sections it touched.
  const setData = (change) => {
    setEdits((prevEdits) => {
      const prev = withDefaults(prevEdits)
      const next = change(prev)
      const changed = SECTIONS.filter((key) => next[key] !== prev[key])
      return { ...prevEdits, ...Object.fromEntries(changed.map((key) => [key, next[key]])) }
    })
  }

  useEffect(removeOldSubmissions, [])

  // Save edits made in /admin; ordinary visitors have none, so nothing is stored
  useEffect(() => {
    try {
      if (Object.keys(edits).length) localStorage.setItem(STORAGE_KEY, JSON.stringify(edits))
      else localStorage.removeItem(STORAGE_KEY)
    } catch (err) {
      console.error("Failed to save CMS data to localStorage:", err)
    }
  }, [edits])

  // --- Gallery Actions ---
  const addGalleryItem = (item) => {
    const newItem = {
      id: Date.now(),
      year: item.year || new Date().getFullYear().toString(),
      ...item,
    }
    setData((prev) => ({
      ...prev,
      gallery: [newItem, ...prev.gallery],
    }))
    return newItem
  }

  const updateGalleryItem = (id, updatedFields) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item) =>
        item.id === id ? { ...item, ...updatedFields } : item
      ),
    }))
  }

  const deleteGalleryItem = (id) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((item) => item.id !== id),
    }))
  }

  const addSpotlightItem = (item) => {
    const newItem = {
      id: `spotlight-${Date.now()}`,
      year: item.year || new Date().getFullYear().toString(),
      ...item,
    }
    setData((prev) => ({
      ...prev,
      spotlight: [newItem, ...prev.spotlight],
    }))
  }

  const deleteSpotlightItem = (id) => {
    setData((prev) => ({
      ...prev,
      spotlight: prev.spotlight.filter((item) => item.id !== id),
    }))
  }

  // --- Staff Actions ---
  const addLeadershipMember = (member) => {
    setData((prev) => ({
      ...prev,
      leadership: [...prev.leadership, member],
    }))
  }

  const updateLeadershipMember = (index, updated) => {
    setData((prev) => ({
      ...prev,
      leadership: prev.leadership.map((m, i) => (i === index ? updated : m)),
    }))
  }

  const deleteLeadershipMember = (index) => {
    setData((prev) => ({
      ...prev,
      leadership: prev.leadership.filter((_, i) => i !== index),
    }))
  }

  const addTeacher = (teacher) => {
    setData((prev) => ({
      ...prev,
      teachers: [teacher, ...prev.teachers],
    }))
  }

  const updateTeacher = (index, updated) => {
    setData((prev) => ({
      ...prev,
      teachers: prev.teachers.map((t, i) => (i === index ? updated : t)),
    }))
  }

  const deleteTeacher = (index) => {
    setData((prev) => ({
      ...prev,
      teachers: prev.teachers.filter((_, i) => i !== index),
    }))
  }

  // --- News Actions ---
  const addNewsItem = (item) => {
    const newItem = {
      id: Date.now(),
      date: item.date || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      ...item,
    }
    setData((prev) => ({
      ...prev,
      news: [newItem, ...prev.news],
    }))
    return newItem
  }

  const updateNewsItem = (id, updatedFields) => {
    setData((prev) => ({
      ...prev,
      news: prev.news.map((item) => (item.id === id ? { ...item, ...updatedFields } : item)),
    }))
  }

  const deleteNewsItem = (id) => {
    setData((prev) => ({
      ...prev,
      news: prev.news.filter((item) => item.id !== id),
    }))
  }

  // --- School Info / Stats ---
  const updateSchoolInfo = (updatedFields) => {
    setData((prev) => ({
      ...prev,
      schoolInfo: { ...prev.schoolInfo, ...updatedFields },
    }))
  }

  // --- Submissions Inbox ---
  const updateSubmissionStatus = (id, status) => {
    setData((prev) => ({
      ...prev,
      submissions: prev.submissions.map((s) => (s.id === id ? { ...s, status } : s)),
    }))
  }

  const deleteSubmission = (id) => {
    setData((prev) => ({
      ...prev,
      submissions: prev.submissions.filter((s) => s.id !== id),
    }))
  }

  // --- System Reset & Export ---
  const resetToDefaults = () => {
    setEdits({})
    localStorage.removeItem(STORAGE_KEY)
  }

  const exportData = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`
    const downloadAnchor = document.createElement("a")
    downloadAnchor.setAttribute("href", jsonString)
    downloadAnchor.setAttribute("download", `golden-crown-cms-backup-${new Date().toISOString().slice(0,10)}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
  }

  const importData = (importedJson) => {
    try {
      const parsed = typeof importedJson === "string" ? JSON.parse(importedJson) : importedJson
      const { valid, invalid } = checkSavedData(parsed)
      if (invalid.length) {
        return { success: false, error: `these sections are damaged: ${invalid.join(", ")}. Nothing was changed.` }
      }
      if (!Object.keys(valid).length) {
        return { success: false, error: "this file is not a Golden Crown School backup. Nothing was changed." }
      }
      const restored = upgradeSaved(valid)
      // Saved here, not only by the effect: Settings reloads the page straight away.
      localStorage.setItem(STORAGE_KEY, JSON.stringify(restored))
      setEdits(restored)
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  return (
    <DataContext.Provider
      value={{
        ...data,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        addSpotlightItem,
        deleteSpotlightItem,
        addLeadershipMember,
        updateLeadershipMember,
        deleteLeadershipMember,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        addNewsItem,
        updateNewsItem,
        deleteNewsItem,
        updateSchoolInfo,
        updateSubmissionStatus,
        deleteSubmission,
        resetToDefaults,
        exportData,
        importData,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
