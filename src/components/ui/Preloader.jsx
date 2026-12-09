import { useEffect, useState } from "react"
import { ASSETS, onImgError } from "../../data/images"
import { MOTTO } from "../../data/contact"

export const PRELOADER_KEY = "golden-crown-preloader-seen"
// When the kente curtain starts to part (the hero animates in from here)...
export const PRELOADER_REVEAL_MS = 1500
// ...and when the preloader is removed.
export const PRELOADER_MS = 2200

// True when the preloader will cover the page on this load.
export function preloaderWillShow() {
  try {
    return (
      !sessionStorage.getItem(PRELOADER_KEY) &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
  } catch {
    return false
  }
}

const WARP_COUNT = 16
const WEFT_COUNT = 9

// One full-screen kente cloth: warp threads drop in, then patterned weft
// bands shoot across them, alternating sides like a shuttle.
function KenteCloth() {
  return (
    <div className="kente-cloth">
      <div className="kente-warp">
        {Array.from({ length: WARP_COUNT }, (_, i) => (
          <span key={i} style={{ animationDelay: `${i * 22}ms` }} />
        ))}
      </div>
      <div className="kente-weft">
        {Array.from({ length: WEFT_COUNT }, (_, i) => (
          <span
            key={i}
            className={`${i % 2 ? "kente-band-b kente-from-right" : "kente-band-a kente-from-left"}`}
            style={{ animationDelay: `${330 + i * 65}ms` }}
          />
        ))}
      </div>
    </div>
  )
}

// First-visit intro: a kente cloth weaves itself, the school badge appears at
// its centre, then the cloth parts like a curtain to reveal the site.
// Pure CSS animation (transform/opacity only); skipped with reduced motion.
export default function Preloader() {
  const [done, setDone] = useState(() => !preloaderWillShow())

  useEffect(() => {
    if (done) return undefined

    document.body.style.overflow = "hidden"
    const finish = () => {
      try {
        sessionStorage.setItem(PRELOADER_KEY, "true")
      } catch {
        /* private mode: show again next time */
      }
      setDone(true)
      document.body.style.overflow = ""
    }
    const timer = setTimeout(finish, PRELOADER_MS)
    // Let the page scroll as soon as the curtain opens.
    const unlock = setTimeout(() => (document.body.style.overflow = ""), PRELOADER_REVEAL_MS + 300)
    return () => {
      clearTimeout(timer)
      clearTimeout(unlock)
      document.body.style.overflow = ""
    }
  }, [])

  if (done) return null

  return (
    <div className="kente-intro fixed inset-0 z-[100] pointer-events-none" role="status" aria-label="Loading Golden Crown School">
      <div className="kente-half kente-half-left">
        <KenteCloth />
      </div>
      <div className="kente-half kente-half-right">
        <KenteCloth />
      </div>

      <div className="kente-emblem absolute inset-0 flex flex-col items-center justify-center">
        <div className="h-32 w-32 sm:h-36 sm:w-36 rounded-full bg-white ring-4 ring-crown-gold shadow-2xl shadow-black/50 flex items-center justify-center">
          <img src={ASSETS.badge} onError={onImgError} alt="" className="h-[82%] w-[82%] object-contain" />
        </div>
        <p className="mt-5 rounded-full bg-crown-blue-dark/90 px-5 py-1.5 font-poppins font-bold text-white text-lg sm:text-xl tracking-wide shadow-lg">
          Golden Crown School
        </p>
        <p className="mt-2 rounded-full bg-crown-blue-dark/90 px-4 py-1 text-crown-gold text-sm italic shadow-lg">
          {MOTTO}
        </p>
      </div>
    </div>
  )
}
