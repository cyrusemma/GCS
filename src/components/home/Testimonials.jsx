import { useState, useEffect, useRef } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion"
import { Pause, Play } from "lucide-react"
import SectionTitle from "../ui/SectionTitle"
import TestimonialCard from "../ui/TestimonialCard"
import { IMAGES } from "../../data/images"

const testimonials = [
  { quote: "Golden Crown has been a blessing to our family. My daughter reads confidently and loves going to school every morning.", name: "Mrs. Adwoa Mensah", role: "Parent of Basic 3 Student", image: IMAGES.parent_1 },
  { quote: "The teachers genuinely care. My son's BECE results opened doors to a top senior high school. Forever grateful.", name: "Mr. Kojo Annan", role: "Parent of JHS 3 Graduate", image: IMAGES.parent_2 },
  { quote: "Discipline, academics, and warmth all in one school. I recommend Golden Crown to every parent in Lashibi.", name: "Mrs. Esi Bonsu", role: "Parent of KG 2 Student", image: IMAGES.parent_3 },
  { quote: "From Creche to Primary, the care has been consistent. The communication with parents is excellent.", name: "Mr. Yaw Owusu", role: "Parent of Basic 1 Student", image: IMAGES.parent_2 },
  { quote: "My twins are thriving. The safe environment and qualified teachers give me real peace of mind.", name: "Mrs. Akua Darko", role: "Parent of Nursery Students", image: IMAGES.parent_1 },
]

const ROTATE_MS = 6000

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(3)
  const [userPaused, setUserPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { amount: 0.3 })
  const reduceMotion = useReducedMotion()
  // Rotate only while on screen, not paused, and not hovered or focused.
  const autoplay = !reduceMotion && !userPaused && !hovering && inView

  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : 3)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  // A fresh timer per slide, so clicking a dot restarts the countdown.
  useEffect(() => {
    if (!autoplay) return undefined
    const timer = setTimeout(() => setIndex((i) => (i + 1) % testimonials.length), ROTATE_MS)
    return () => clearTimeout(timer)
  }, [index, autoplay])

  // Build the visible window of cards, wrapping around the array.
  const visible = Array.from({ length: perView }, (_, k) => testimonials[(index + k) % testimonials.length])

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-24 bg-crown-blue-dark"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHovering(false)
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="What Parents Say"
          subtitle="Hear from the families who make up the Golden Crown School community."
          light
        />
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 min-h-[230px]" aria-live={autoplay ? "off" : "polite"}>
          {/* Cards keep their identity, so as the window moves one step only
              the new card fades in; the others slide along. */}
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((t) => (
              <motion.div
                key={t.name}
                layout
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <TestimonialCard item={t} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex justify-center items-center gap-2 mt-8">
          {!reduceMotion && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Resume testimonials" : "Pause testimonials"}
              className="mr-2 h-8 w-8 rounded-full flex items-center justify-center text-white/80 hover:text-crown-gold border border-white/20"
            >
              {userPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className={`relative h-2.5 rounded-full transition-all before:absolute before:-inset-3 before:content-[""] ${
                i === index ? "w-8 bg-crown-gold" : "w-2.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
