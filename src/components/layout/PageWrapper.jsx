import { motion } from "framer-motion"

// Quick cross-fade between routes (AnimatePresence in App waits for the exit,
// so keep both halves short to keep navigation feeling instant).
export default function PageWrapper({ children }) {
  return (
    <motion.main
      id="main-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.22, ease: "easeOut" } }}
      exit={{ opacity: 0, transition: { duration: 0.12, ease: "easeIn" } }}
    >
      {children}
    </motion.main>
  )
}
