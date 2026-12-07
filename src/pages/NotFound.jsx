import { Link } from "react-router-dom"
import { Home, PhoneCall } from "lucide-react"
import SEO from "../components/ui/SEO"
import { ASSETS, onImgError } from "../data/images"

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" path="/404" noindex />
      <section className="pt-32 pb-24 min-h-[70vh] flex items-center bg-crown-white dark:bg-[#0a1124]">
        <div className="max-w-xl mx-auto px-4 text-center">
          <img
            src={ASSETS.badge}
            onError={onImgError}
            alt=""
            aria-hidden="true"
            className="h-20 w-20 mx-auto object-contain mb-6 opacity-90"
          />
          <p className="font-poppins font-bold text-crown-gold text-5xl">404</p>
          <h1 className="mt-2 font-poppins font-bold text-2xl sm:text-3xl text-crown-blue dark:text-white">
            We couldn't find that page
          </h1>
          <p className="mt-3 text-gray-600 dark:text-slate-300">
            The link may be old or mistyped. Try the home page, or contact the school office.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-crown-gold hover:bg-crown-gold-light text-crown-blue-dark font-semibold px-6 py-3 rounded-full transition-colors"
            >
              <Home size={18} /> Go to Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-crown-blue dark:border-crown-gold text-crown-blue dark:text-crown-gold font-semibold px-6 py-3 rounded-full hover:bg-crown-blue hover:text-white dark:hover:bg-crown-gold dark:hover:text-crown-blue-dark transition-colors"
            >
              <PhoneCall size={18} /> Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
