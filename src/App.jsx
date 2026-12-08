import { useEffect, lazy, Suspense } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"

import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import PageWrapper from "./components/layout/PageWrapper"
import WhatsAppButton from "./components/ui/WhatsAppButton"
import Preloader from "./components/ui/Preloader"
import BackgroundWatermark from "./components/ui/BackgroundWatermark"

import Home from "./pages/Home"

// Every page except Home is its own download, so the first visit only loads
// what it shows. The rest are fetched quietly once the browser is idle, so
// clicking a link later is still instant.
const pageLoaders = {
  About: () => import("./pages/About"),
  Academics: () => import("./pages/Academics"),
  Admissions: () => import("./pages/Admissions"),
  StudentLife: () => import("./pages/StudentLife"),
  Gallery: () => import("./pages/Gallery"),
  News: () => import("./pages/News"),
  Parents: () => import("./pages/Parents"),
  Staff: () => import("./pages/Staff"),
  Contact: () => import("./pages/Contact"),
  Portal: () => import("./pages/Portal"),
  Admin: () => import("./pages/Admin"),
  NotFound: () => import("./pages/NotFound"),
}
const About = lazy(pageLoaders.About)
const Academics = lazy(pageLoaders.Academics)
const Admissions = lazy(pageLoaders.Admissions)
const StudentLife = lazy(pageLoaders.StudentLife)
const Gallery = lazy(pageLoaders.Gallery)
const News = lazy(pageLoaders.News)
const Parents = lazy(pageLoaders.Parents)
const Staff = lazy(pageLoaders.Staff)
const Contact = lazy(pageLoaders.Contact)
const Portal = lazy(pageLoaders.Portal)
const Admin = lazy(pageLoaders.Admin)
const NotFound = lazy(pageLoaders.NotFound)

function usePrefetchPages() {
  useEffect(() => {
    // Skip on data-saver / very slow connections.
    const conn = navigator.connection
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))) return undefined
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 2500))
    const cancel = window.cancelIdleCallback || clearTimeout
    const id = idle(() => Object.values(pageLoaders).forEach((load) => load().catch(() => {})), { timeout: 6000 })
    return () => cancel(id)
  }, [])
}

// Shown for the moment a page is still downloading.
const PageFallback = () => <div className="min-h-screen" aria-busy="true" />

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
    <Suspense fallback={<PageFallback />}>
      <Component />
    </Suspense>
  </PageWrapper>
)

export default function App() {
  const location = useLocation()
  usePrefetchPages()

  return (
    <div className="font-poppins relative flex flex-col min-h-screen bg-crown-white dark:bg-[#0a1124] transition-colors overflow-x-hidden">
      <BackgroundWatermark />
      <Preloader />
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
