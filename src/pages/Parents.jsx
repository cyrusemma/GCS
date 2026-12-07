import { Link } from "react-router-dom"
import {
  LogIn, Download, Smartphone, Building2, Users, ExternalLink, FileText,
} from "lucide-react"
import PageBanner from "../components/ui/PageBanner"
import SectionTitle from "../components/ui/SectionTitle"
import SEO from "../components/ui/SEO"
import { IMAGES, onImgError } from "../data/images"
import { nextPtaMeeting } from "../data/events"

const downloads = [
  { label: "Admission Form", to: "/admissions#application-form" },
  { label: "Fee Structure", to: "/admissions#fees-section" },
  { label: "School Handbook", to: "#handbook" },
]

const resources = [
  { label: "Ghana Education Service (GES)", url: "https://ges.gov.gh" },
  { label: "GES Standards-Based Curriculum", url: "https://nacca.gov.gh" },
  { label: "BECE Past Questions & Resources", url: "https://waecgh.org" },
]

export default function Parents() {
  return (
    <>
      <SEO
        title="For Parents"
        path="/parents"
        description="Parent portal, fee payment information, PTA, downloads, and resources for Golden Crown School families."
      />
      <PageBanner
        title="For Parents"
        subtitle="Everything you need to support your child's journey with us."
        breadcrumb="Parents"
      />

      {/* Portal CTA + handbook */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0a1124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
          <div className="bg-crown-blue text-white rounded-2xl p-8 flex flex-col">
            <LogIn className="text-crown-gold mb-4" size={36} />
            <h3 className="font-poppins font-bold text-2xl mb-2">Parent Portal</h3>
            <p className="text-white/85 text-sm mb-6 flex-1">
              Check your child's results, view fee statements, and receive school notifications — all
              in one secure place.
            </p>
            <Link
              to="/portal"
              className="inline-flex items-center gap-2 bg-crown-gold hover:bg-crown-gold-light text-crown-blue-dark font-semibold px-6 py-3 rounded-full transition-colors self-start"
            >
              Go to Portal <LogIn size={18} />
            </Link>
          </div>
          <div id="handbook" className="bg-crown-gold/10 border border-crown-gold/40 rounded-2xl p-8 flex flex-col scroll-mt-24">
            <FileText className="text-crown-blue dark:text-crown-gold-light mb-4" size={36} />
            <h3 className="font-poppins font-bold text-2xl text-crown-blue dark:text-crown-gold-light mb-2">Student Handbook</h3>
            <p className="text-gray-600 dark:text-slate-300 text-sm mb-6 flex-1">
              Our handbook covers school rules, the code of conduct, uniform policy, and everything
              parents and pupils need to know.
            </p>
            <Link
              to="/parents#handbook"
              className="inline-flex items-center gap-2 bg-crown-blue hover:bg-crown-blue-light text-white font-semibold px-6 py-3 rounded-full transition-colors self-start"
            >
              <Download size={18} /> View Student Handbook
            </Link>
          </div>
        </div>
      </section>

      {/* Fee payment + PTA */}
      <section className="py-16 lg:py-24 bg-crown-white dark:bg-[#0a1124] border-t-2 border-crown-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <SectionTitle title="Fee Payment" center={false} />
            <div className="space-y-4">
              {[
                { Icon: Smartphone, title: "Mobile Money", text: "Pay conveniently via MTN, Telecel, or AirtelTigo mobile money. Use your child's name as reference.", image: IMAGES.payment_mobile },
                { Icon: Building2, title: "Bank Transfer", text: "Direct bank transfer or deposit. Contact the school office for current account details.", image: IMAGES.payment_bank },
                { Icon: Users, title: "In Person", text: "Pay at the school accounts office during office hours and collect an official receipt.", image: IMAGES.payment_person },
              ].map(({ Icon, title, text, image }) => (
                <div key={title} className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-700 shadow-sm flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={image}
                      onError={onImgError}
                      alt={title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-crown-blue-dark/80 via-crown-blue/40 to-transparent" />
                    <div className="absolute bottom-3 left-4 h-10 w-10 rounded-xl bg-crown-gold/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                      <Icon className="text-crown-blue-dark" size={20} />
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-poppins font-semibold text-crown-blue dark:text-crown-gold-light">{title}</h4>
                    <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">{text}</p>
                  </div>
                </div>
              ))}
              <p className="text-xs text-gray-500 dark:text-slate-400">Contact the school office for account details and the latest fee schedule.</p>
            </div>
          </div>

          <div>
            <SectionTitle title="Parent-Teacher Association" center={false} />
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-7 border border-gray-100 dark:border-slate-700 shadow-sm">
              <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                Our active PTA works hand-in-hand with the school to improve facilities, support
                school events, and strengthen the bond between home and school. Every parent is
                automatically a member.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-slate-300">
                <li><strong className="text-crown-blue dark:text-crown-gold-light">When we meet:</strong> Once each term, plus an AGM at year-end.</li>
                <li><strong className="text-crown-blue dark:text-crown-gold-light">Next meeting:</strong> {nextPtaMeeting}.</li>
                <li><strong className="text-crown-blue dark:text-crown-gold-light">How to join:</strong> Simply attend the next meeting — all parents are welcome.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#0a1124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Downloads" subtitle="Key documents, ready when you need them." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {downloads.map((d) => (
              <Link
                key={d.label}
                to={d.to}
                className="flex items-center gap-4 bg-crown-white dark:bg-slate-900 rounded-xl p-5 border border-gray-100 dark:border-slate-700 hover:border-crown-gold transition-colors"
              >
                <div className="h-11 w-11 shrink-0 rounded-full bg-crown-blue text-white flex items-center justify-center">
                  <Download size={20} />
                </div>
                <span className="font-medium text-crown-blue dark:text-crown-gold-light">{d.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Parent resources */}
      <section className="py-16 lg:py-24 bg-crown-white dark:bg-[#0a1124] border-t-2 border-crown-gold">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Parent Resources" subtitle="Helpful external links for parents." />
          <div className="space-y-3">
            {resources.map((r) => (
              <a
                key={r.label}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-white dark:bg-slate-800 rounded-xl px-5 py-4 border border-gray-100 dark:border-slate-700 hover:border-crown-gold transition-colors"
              >
                <span className="font-medium text-crown-blue dark:text-crown-gold-light">{r.label}</span>
                <ExternalLink size={18} className="text-crown-gold" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
