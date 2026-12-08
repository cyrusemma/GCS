import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "framer-motion"

// Count-up stat. Counts once when scrolled into view, writing straight to the
// DOM (no React re-render per frame). Screen readers always get the final value.
export default function StatCard({ value, prefix = "", suffix = "", label }) {
  const ref = useRef(null)
  const numberRef = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const node = numberRef.current
    if (!node) return undefined
    if (reduceMotion) {
      node.textContent = `${prefix}${value}${suffix}`
      return undefined
    }
    if (!inView) return undefined
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (v) => {
        node.textContent = `${prefix}${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, reduceMotion, value, prefix, suffix])

  return (
    <div ref={ref} className="text-center">
      <div className="font-poppins font-bold text-4xl sm:text-5xl text-crown-gold tabular-nums">
        <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
        <span ref={numberRef} aria-hidden="true">{`${prefix}0${suffix}`}</span>
      </div>
      <div className="mt-2 text-white/85 text-sm sm:text-base font-medium">{label}</div>
    </div>
  )
}
