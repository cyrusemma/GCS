import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X, Calendar, Pin, AlertTriangle } from "lucide-react"
import PageBanner from "../components/ui/PageBanner"
import SectionTitle from "../components/ui/SectionTitle"
import NewsCard from "../components/ui/NewsCard"
import SEO from "../components/ui/SEO"
import { useData } from "../context/DataContext"
import { announcements } from "../data/events"
import { onImgError } from "../data/images"
import EventCalendar from "../components/ui/EventCalendar"
import { useDialog } from "../hooks/useDialog"


export default function News() {
  const { news } = useData()
  const [article, setArticle] = useState(null)
  const dialogRef = useDialog(Boolean(article), () => setArticle(null))

  return (
    <>
      <SEO
        title="News & Events"
        path="/news"
        description="Latest news, announcements, and upcoming events from Golden Crown School, Lashibi."
      />
      <PageBanner
        title="News & Events"
        subtitle="The latest stories, announcements, and dates from Golden Crown School."
        breadcrumb="News"
      />

      {/* News grid */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0a1124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="School News" subtitle="Catch up on everything happening in our community." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item) => (
              <NewsCard key={item.id} item={item} onOpen={() => setArticle(item)} />
            ))}
          </div>
        </div>
      </section>

      {/* Event calendar */}
      <section className="py-16 lg:py-24 bg-crown-white dark:bg-[#0a1124] border-t-2 border-crown-gold">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Event Calendar" subtitle="Key school dates, month by month." />
          <EventCalendar />
        </div>
      </section>

      {/* Announcements / notice board */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0a1124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Notice Board" subtitle="Important announcements for parents and pupils." />
          <div className="grid sm:grid-cols-2 gap-6">
            {announcements.map((a) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20, rotate: -1 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`relative rounded-xl p-6 shadow-sm border ${
                  a.urgent ? "bg-crown-gold/10 border-crown-gold/40" : "bg-crown-white dark:bg-slate-900 border-gray-100 dark:border-slate-700"
                }`}
              >
                <Pin className="absolute -top-2 left-5 text-crown-blue dark:text-crown-gold-light rotate-45" size={22} />
                <div className="flex items-center gap-2 mb-2">
                  {a.urgent && <AlertTriangle size={18} className="text-crown-gold" />}
                  <h3 className="font-poppins font-semibold text-crown-blue dark:text-crown-gold-light">{a.title}</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-slate-300">{a.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Article modal */}
      <AnimatePresence>
        {article && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
            onClick={() => setArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={article?.title || "News article"}
              tabIndex={-1}
              className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto"
            >
              <button
                onClick={() => setArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/90 text-gray-700 dark:text-slate-300 flex items-center justify-center shadow"
              >
                <X size={20} />
              </button>
              <img
                src={article.image}
                onError={onImgError}
                alt={article.title}
                className="w-full h-60 object-cover rounded-t-2xl"
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-slate-400 mb-3">
                  <span className="bg-crown-gold text-crown-blue-dark font-semibold px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} className="text-crown-blue dark:text-crown-gold-light" /> {article.date}
                  </span>
                </div>
                <h2 className="font-poppins font-bold text-2xl text-crown-blue dark:text-crown-gold-light mb-4">{article.title}</h2>
                <p className="text-gray-600 dark:text-slate-300 leading-relaxed">{article.body}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
