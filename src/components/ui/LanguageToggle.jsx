import { Languages } from "lucide-react"
import { useI18n } from "../../context/I18nContext"
import { languages } from "../../data/i18n"

// Switches between English and Twi. Shows the language it will switch to.
export default function LanguageToggle({ className = "", showName = false }) {
  const { lang, setLang } = useI18n()
  const next = languages.find((l) => l.code !== lang) || languages[0]
  return (
    <button
      type="button"
      onClick={() => setLang(next.code)}
      aria-label={`Switch language to ${next.name}`}
      title={`Switch to ${next.name}`}
      className={className}
    >
      <Languages size={showName ? 15 : 16} aria-hidden="true" />
      <span className="text-xs font-semibold">{showName ? next.name : next.label}</span>
    </button>
  )
}
