import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"

import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import PageWrapper from "./components/layout/PageWrapper"
import WhatsAppButton from "./components/ui/WhatsAppButton"
import Preloader from "./components/ui/Preloader"
import RouteCurtain from "./components/ui/RouteCurtain"
import BackgroundWatermark from "./components/ui/BackgroundWatermark"

import Home from "./pages/Home"
import About from "./pages/About"
import Academics from "./pages/Academics"
import Admissions from "./pages/Admissions"
import StudentLife from "./pages/StudentLife"
import Gallery from "./pages/Gallery"
import News from "./pages/News"
import Parents from "./pages/Parents"
import Staff from "./pages/Staff"
import Contact from "./pages/Contact"
import Portal from "./pages/Portal"
import Admin from "./pages/Admin"
import NotFound from "./pages/NotFound"

// Scroll to a #section when the URL has one. The new page mounts only after
// the old one has faded out, so keep looking for the element for a moment.
function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) return undefined
    const id = decodeURIComponent(hash.slice(1))
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame
    let tries = 0
    const find = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" })
        return
      }
      if (tries++ < 180) frame = requestAnimationFrame(find)
    }
    find()
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
  return null
}

// Jump to the top once the old page has finished fading out (unless we are
// heading to a #section, which ScrollToHash handles).
const scrollToTopAfterExit = () => {
  if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" })
}

const page = (Component) => (
  <PageWrapper>
    <Component />
  </PageWrapper>
)

export default function App() {
  const location = useLocation()

  return (
    <div className="font-poppins relative flex flex-col min-h-screen bg-crown-white dark:bg-[#0a1124] transition-colors overflow-x-hidden">
      <BackgroundWatermark />
      <Preloader />
      <RouteCurtain />
      <ScrollToHash />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1">
        <AnimatePresence mode="wait" onExitComplete={scrollToTopAfterExit}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={page(Home)} />
            <Route path="/about" element={page(About)} />
            <Route path="/academics" element={page(Academics)} />
            <Route path="/admissions" element={page(Admissions)} />
            <Route path="/student-life" element={page(StudentLife)} />
            <Route path="/gallery" element={page(Gallery)} />
            <Route path="/news" element={page(News)} />
            <Route path="/parents" element={page(Parents)} />
            <Route path="/staff" element={page(Staff)} />
            <Route path="/contact" element={page(Contact)} />
            <Route path="/portal" element={page(Portal)} />
            <Route path="/admin" element={page(Admin)} />
            <Route path="*" element={page(NotFound)} />
          </Routes>
        </AnimatePresence>
        </div>
        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  )
}
