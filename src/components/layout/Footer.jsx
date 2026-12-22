import { useState } from "react"
import { Link } from "react-router-dom"
import { MapPin, Phone, Mail, Send, MessageCircle, ArrowUp } from "lucide-react"
import { ASSETS, onImgError } from "../../data/images"
import { useI18n } from "../../context/I18nContext"
import { useData } from "../../context/DataContext"
import { PHONE_DISPLAY, EMAIL, MAP_DIRECTIONS_URL, telHref, whatsappHref } from "../../data/contact"
import { academicYearLabel } from "../../lib/academicYear"

const quickLinks = [
  { to: "/about", key: "aboutUs", label: "About Us" },
  { to: "/academics", key: "academics", label: "Academics" },
  { to: "/admissions", key: "admissions", label: "Admissions" },
  { to: "/student-life", key: "studentLife", label: "Student Life" },
  { to: "/staff", key: "staff", label: "Our Staff" },
  { to: "/gallery", key: "gallery", label: "Gallery" },
  { to: "/news", key: "news", label: "News & Events" },
  { to: "/contact", key: "contact", label: "Contact" },
]

const downloads = [
  { label: "Admission Form", to: "/admissions#application-form" },
  { label: "Fee Structure", to: "/admissions#fees-section" },
  { label: "School Handbook", to: "/parents#handbook" },
]

export default function Footer() {
  const [email, setEmail] = useState("")
  const [newsletterRequested, setNewsletterRequested] = useState(false)
  const { t, lang } = useI18n()
  const { schoolInfo } = useData()
  const schoolEmail = schoolInfo?.email || EMAIL
  const schoolPhone = schoolInfo?.phone || PHONE_DISPLAY

  const handleSubscribe = (e) => {
    e.preventDefault()
    const address = email.trim()
    if (!address) return

    const subject = encodeURIComponent("Golden Crown School newsletter subscription")
    const body = encodeURIComponent(`Please add ${address} to the Golden Crown School newsletter.`)
    window.location.href = `mailto:${schoolEmail}?subject=${subject}&body=${body}`
    setNewsletterRequested(true)
  }

  return (
    <footer className="relative bg-crown-blue-dark text-white">
      {/* Gold wave divider */}
      <div className="absolute -top-px inset-x-0 overflow-hidden leading-none rotate-180">
        <svg
          className="relative block w-full h-[40px]"
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,20 C300,40 600,0 900,20 C1050,30 1150,15 1200,20 L1200,40 L0,40 Z"
            fill="#D4AF37"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1 — identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={ASSETS.badgeSmall}
                onError={onImgError}
                alt="Golden Crown School badge"
                className="h-14 w-14 object-contain rounded-full bg-white p-1 ring-2 ring-crown-gold shadow-md"
              />
              <div>
                <h3 className="font-poppins font-bold text-lg">Golden Crown School</h3>
                <p className="text-crown-gold text-sm font-medium">{schoolInfo?.motto || t("footer.tagline")}</p>
              </div>
            </div>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-crown-gold shrink-0 mt-0.5" />
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                  aria-label="Get directions to Golden Crown School on Google Maps (opens in a new tab)"
                >
                  {schoolInfo?.address || "MXM6+VVC, Lashibi, Greater Accra, Ghana"}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-crown-gold shrink-0" />
                <a href={telHref(schoolPhone)} className="hover:text-white">
                  {schoolPhone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle size={18} className="text-crown-gold shrink-0" />
                <a
                  href={whatsappHref("Hello, I would like to enquire about Golden Crown School")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-crown-gold shrink-0" />
                <a href={`mailto:${schoolEmail}`} className="hover:text-white break-all">
                  {schoolEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 — links + downloads */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-poppins font-semibold text-crown-gold mb-4">{t("footer.quickLinks")}</h4>
              <ul className="space-y-2 text-sm text-white/80">
                {quickLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-white transition-colors">
                      {lang === "en" ? l.label : t(`nav.${l.key}`, l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-poppins font-semibold text-crown-gold mb-4">{t("footer.downloads")}</h4>
              <ul className="space-y-2 text-sm text-white/80">
                {downloads.map((d) => (
                  <li key={d.to}>
                    <Link to={d.to} className="hover:text-white transition-colors">{d.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3 — term + social + newsletter */}
          <div>
            <h4 className="font-poppins font-semibold text-crown-gold mb-4">{t("footer.term")}</h4>
            <p className="text-sm text-white/80 mb-1">{academicYearLabel()} Academic Year</p>
            <p className="text-sm text-white/80 mb-5">School Hours: Mon–Fri, 7:00am – 5:00pm</p>

            <div className="mb-6">
              <p className="text-xs text-white/60 uppercase tracking-wider mb-2 font-medium">Follow Us</p>
              <a
                href="https://www.tiktok.com/@goldencrownschool"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Golden Crown School on TikTok"
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-crown-gold hover:text-crown-blue-dark text-white text-sm font-medium transition-all border border-white/10 hover:border-crown-gold"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
                </svg>
                <span>@goldencrownschool</span>
              </a>
            </div>

            <h4 className="font-poppins font-semibold text-crown-gold mb-3">{t("footer.newsletter")}</h4>
            {newsletterRequested ? (
              <p role="status" className="text-sm text-crown-gold-light">
                Your email app should open to request subscription. If it does not, email{" "}
                <a className="underline" href={`mailto:${schoolEmail}`}>
                  {schoolEmail}
                </a>
                .
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 rounded-l-md px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-crown-gold"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="bg-crown-gold hover:bg-crown-gold-light text-crown-blue-dark px-3 rounded-r-md flex items-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/70 pb-16 sm:pb-0 sm:pr-20">
          <p className="text-center sm:text-left">© {new Date().getFullYear()} Golden Crown School, Lashibi. {t("footer.rights")}</p>
          <div className="flex items-center gap-5">
            <a href="https://www.goldencrownschool.org" className="text-crown-gold hover:text-crown-gold-light transition-colors">
              www.goldencrownschool.org
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-white/80 hover:border-crown-gold hover:text-crown-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
            >
              <ArrowUp size={14} aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
