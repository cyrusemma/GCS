import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, ChevronDown, GraduationCap, Award, CalendarCheck } from "lucide-react"
import { ASSETS, onImgError } from "../../data/images"
import { useI18n } from "../../context/I18nContext"
import { useData } from "../../context/DataContext"
import { MOTTO } from "../../data/contact"
import { PRELOADER_MS, preloaderWillShow } from "../ui/Preloader"

const FOUNDED = 2004

// Optional looping campus video: set this to e.g. "/assets/campus.mp4" once a
// file exists in /public/assets. The building photo is used otherwise.
const HERO_VIDEO = null

// The entrance animation plays once per visit; coming back to Home later
// shows the hero straight away.
let introPlayed = false

export default function Hero() {
  const { t } = useI18n()
  const { schoolInfo } = useData()

  const [intro] = useState(() => {
    if (introPlayed) return null
    introPlayed = true
    return { delay: preloaderWillShow() ? PRELOADER_MS / 1000 : 0.1 }
  })

  // Builds entrance props for one element; empty after the first visit.
  const enter = (order, y = 18) =>
    intro
      ? {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay: intro.delay + order * 0.1, ease: [0.22, 1, 0.36, 1] },
        }
      : {}

  const facts = [
    { Icon: CalendarCheck, value: `${new Date().getFullYear() - FOUNDED}+`, label: "Years of excellence" },
    { Icon: Award, value: schoolInfo?.becePassRate || "94%", label: "BECE pass rate" },
    { Icon: GraduationCap, value: "Creche–JHS", label: "All basic levels" },
  ]

  return (
    <section className="relative hero-height min-h-[640px] w-full overflow-hidden bg-crown-blue-dark flex items-center">
      {/* Background: slow, GPU-only zoom on the campus photo */}
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_VIDEO ? (
          <video className="w-full h-full object-cover" autoPlay muted loop playsInline poster={ASSETS.building}>
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        ) : (
          <img
            src={ASSETS.building}
            srcSet={ASSETS.buildingSrcSet}
            sizes="100vw"
            onError={onImgError}
            alt=""
            fetchpriority="high"
            decoding="async"
            className="hero-kenburns w-full h-full object-cover"
          />
        )}
        {/* Deep blue wash: strongest behind the text, lighter on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-crown-blue-dark via-crown-blue-dark/85 to-crown-blue-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-crown-blue-dark via-transparent to-crown-blue-dark/40" />
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-crown-gold/15 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 lg:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 items-center">
          {/* Text */}
          <div className="min-w-0 text-center lg:text-left">
            <motion.p
              {...enter(0)}
              className="inline-flex items-center gap-2 rounded-full border border-crown-gold/40 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-medium tracking-wide text-crown-gold-light"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-crown-gold" aria-hidden="true" />
              {t("hero.welcome")} · Est. {FOUNDED} · {t("hero.location")}
            </motion.p>

            <motion.h1
              {...enter(1, 28)}
              className="mt-5 font-poppins font-bold text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight"
            >
              Golden Crown <span className="text-crown-gold">School</span>
            </motion.h1>

            <motion.p
              {...enter(2)}
              className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-lg sm:text-xl italic text-white/90"
            >
              <span className="h-px w-10 bg-crown-gold" aria-hidden="true" />
              “{MOTTO}”
            </motion.p>

            <motion.p
              {...enter(3)}
              className="mt-4 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-white/75"
            >
              A caring KG to JHS school in Lashibi, preparing every child for success with strong
              academics, discipline and good values.
            </motion.p>

            <motion.div {...enter(4)} className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                to="/admissions"
                className="group inline-flex items-center justify-center gap-2 bg-crown-gold hover:bg-crown-gold-light text-crown-blue-dark font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-black/20 transition-colors"
              >
                {t("hero.apply")}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center border border-white/40 text-white hover:bg-white hover:text-crown-blue-dark font-semibold px-7 py-3.5 rounded-full transition-colors"
              >
                {t("hero.learnMore")}
              </Link>
            </motion.div>

            {/* Key facts */}
            <motion.ul
              {...enter(5)}
              className="mt-10 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto lg:mx-0"
            >
              {facts.map(({ Icon, value, label }) => (
                <li
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-3 sm:px-4 sm:py-4 text-left"
                >
                  <Icon size={18} className="text-crown-gold mb-2" aria-hidden="true" />
                  <p className="font-poppins font-bold text-white text-sm sm:text-xl leading-tight">{value}</p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-white/65 leading-snug">{label}</p>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Badge */}
          <motion.div
            {...(intro
              ? {
                  initial: { opacity: 0, scale: 0.92 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.8, delay: intro.delay + 0.2, ease: [0.22, 1, 0.36, 1] },
                }
              : {})}
            className="hidden lg:flex justify-center"
            aria-hidden="true"
          >
            <div className="relative h-80 w-80 xl:h-96 xl:w-96">
              <div className="absolute inset-0 rounded-full border border-crown-gold/40" />
              <div className="absolute inset-5 rounded-full border border-dashed border-crown-gold/30 hero-spin" />
              <div className="absolute inset-12 rounded-full bg-white shadow-2xl shadow-black/40 flex items-center justify-center">
                <img src={ASSETS.badge} onError={onImgError} alt="" className="h-[78%] w-[78%] object-contain" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10" aria-hidden="true">
        <ChevronDown className="text-white/70 animate-bounce-slow" size={30} />
      </div>
    </section>
  )
}
