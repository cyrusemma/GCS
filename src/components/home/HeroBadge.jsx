import { useEffect, useRef } from "react"
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { ASSETS, onImgError } from "../../data/images"

export const NAV_BADGE_ID = "nav-badge"

// How far down the page (as a share of the viewport height) the badge has
// finished docking into the navbar logo.
const DOCK_AT = 0.55

// The crest in layered 3D: rings, disc, badge and a glint sit at different
// depths and tilt with the pointer. Scrolling flies it up into the navbar
// logo. Desktop only (the hero hides it below lg); still with reduced motion.
export default function HeroBadge({ intro }) {
  const reduce = useReducedMotion()
  const wrapRef = useRef(null)

  // ---- Pointer tilt (motion values only: no re-renders) ----
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-1, 1], [-16, 16]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-1, 1], [12, -12]), { stiffness: 120, damping: 18 })
  const glintX = useTransform(rotateY, [-16, 16], ["-35%", "35%"])

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return undefined
    const onMove = (e) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1)
      py.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [reduce, px, py])

  // ---- Scroll: dock into the navbar logo ----
  const { scrollY } = useScroll()
  const geo = useRef({ dx: 0, dy: 0, scale: 0.15, end: 400, ok: false })

  useEffect(() => {
    if (reduce) return undefined
    const measure = () => {
      const el = wrapRef.current
      const nav = document.getElementById(NAV_BADGE_ID)
      if (!el || !nav || !el.offsetParent) {
        geo.current.ok = false
        return
      }
      // Measure without the current docking transform.
      const prev = el.style.transform
      el.style.transform = "none"
      const r = el.getBoundingClientRect()
      el.style.transform = prev
      const n = nav.getBoundingClientRect()
      const y = window.scrollY
      geo.current = {
        dx: n.left + n.width / 2 - (r.left + r.width / 2),
        // Badge centre in page space vs. the fixed navbar logo in viewport space.
        dy: n.top + n.height / 2 - (r.top + y + r.height / 2),
        scale: n.width / r.width,
        end: window.innerHeight * DOCK_AT,
        ok: true,
      }
    }
    measure()
    window.addEventListener("resize", measure)
    // Fonts and the hero entrance can shift layout a moment after mount.
    const t = setTimeout(measure, 2500)
    return () => {
      window.removeEventListener("resize", measure)
      clearTimeout(t)
    }
  }, [reduce])

  // Everything derives straight from scrollY so all four stay in the same frame.
  const dock = (s) => {
    const g = geo.current
    if (!g.ok) return 0
    const p = Math.min(Math.max(s / g.end, 0), 1)
    return p * p * (3 - 2 * p) // smoothstep
  }
  const x = useTransform(scrollY, (s) => dock(s) * geo.current.dx)
  // + s cancels the page scroll, so the badge ends exactly on the fixed logo.
  const y = useTransform(scrollY, (s) => dock(s) * (geo.current.dy + s))
  const scale = useTransform(scrollY, (s) => 1 - dock(s) * (1 - geo.current.scale))
  const opacity = useTransform(scrollY, (s) => {
    const p = dock(s)
    return p < 0.85 ? 1 : 1 - (p - 0.85) / 0.15
  })

  const entrance = intro
    ? {
        initial: { opacity: 0, scale: 0.8, rotateY: -35 },
        animate: { opacity: 1, scale: 1, rotateY: 0 },
        transition: { duration: 1.1, delay: intro.delay + 0.15, ease: [0.22, 1, 0.36, 1] },
      }
    : {}

  return (
    <div className="hidden lg:flex justify-center" aria-hidden="true">
      <motion.div
        ref={wrapRef}
        style={reduce ? undefined : { x, y, scale, opacity }}
        className="pointer-events-none relative z-[60] h-80 w-80 xl:h-96 xl:w-96"
      >
        <motion.div {...entrance} className="h-full w-full" style={{ perspective: 900 }}>
          <motion.div
            style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative h-full w-full"
          >
            {/* Back: soft gold halo */}
            <div
              className="absolute inset-6 rounded-full bg-crown-gold/25 blur-2xl"
              style={{ transform: "translateZ(-60px)" }}
            />
            <div
              className="absolute inset-0 rounded-full border border-crown-gold/40"
              style={{ transform: "translateZ(-30px)" }}
            />
            <div
              className="absolute inset-5 rounded-full border border-dashed border-crown-gold/40 hero-spin"
              style={{ transform: "translateZ(0px)" }}
            />
            {/* Front: white disc, badge, glint */}
            <div
              className="absolute inset-12 rounded-full bg-white shadow-2xl shadow-black/50 ring-4 ring-crown-gold/70 overflow-hidden flex items-center justify-center"
              style={{ transform: "translateZ(40px)" }}
            >
              <img
                src={ASSETS.badge}
                onError={onImgError}
                alt=""
                className="h-[78%] w-[78%] object-contain"
                style={{ transform: "translateZ(30px)" }}
              />
              {!reduce && (
                <motion.div
                  style={{ x: glintX }}
                  className="pointer-events-none absolute inset-y-0 -inset-x-1/4 bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12 mix-blend-overlay"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
