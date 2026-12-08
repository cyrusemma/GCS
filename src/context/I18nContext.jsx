import { createContext, useContext, useEffect, useState } from "react"
import { translations } from "../data/i18n"

const I18nContext = createContext({ lang: "en", setLang: () => {}, t: (k) => k })

function getInitialLang() {
  if (typeof window === "undefined") return "en"
  try {
    return localStorage.getItem("gcs-lang") === "tw" ? "tw" : "en"
  } catch {
    return "en"
  }
}

// Resolve a dotted key path like "nav.home" against the active language,
// falling back to English, then to the key itself.
function resolve(dict, path) {
  return path.split(".").reduce((obj, key) => (obj == null ? undefined : obj[key]), dict)
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  useEffect(() => {
    try {
      localStorage.setItem("gcs-lang", lang)
    } catch {
      /* storage blocked */
    }
    document.documentElement.lang = lang === "tw" ? "tw" : "en"
  }, [lang])

  // t("nav.home") or t("nav.home", "Home"): active language, then English,
  // then the given fallback, then the key itself.
  const t = (key, fallback) => {
    const value = resolve(translations[lang], key)
    if (value != null) return value
    return resolve(translations.en, key) ?? fallback ?? key
  }

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export const useI18n = () => useContext(I18nContext)
