import { useState } from "react"
import { useForm } from "react-hook-form"
import { MapPin, Phone, Mail, Clock, CheckCircle2, AlertCircle } from "lucide-react"
import PageBanner from "../components/ui/PageBanner"
import SectionTitle from "../components/ui/SectionTitle"
import SEO from "../components/ui/SEO"
import { sendEmail } from "../lib/email"
import { useToast } from "../context/ToastContext"
import { useData } from "../context/DataContext"
import { EMAIL, PHONE_DISPLAY, telHref, MAP_EMBED_URL, MAP_DIRECTIONS_URL } from "../data/contact"

const inputClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-crown-blue/40 focus:border-crown-blue"

const infoCards = [
  { Icon: MapPin, title: "Visit Us", text: "MXM6+VVC, Lashibi, Greater Accra Region, Ghana" },
  { Icon: Phone, title: "Call Us", text: PHONE_DISPLAY, href: telHref() },
  { Icon: Mail, title: "Email Us", text: "info@goldencrownschool.org", href: "mailto:info@goldencrownschool.org" },
]

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [status, setStatus] = useState(null) // "success" | "email-app" | "invalid" | "failed"
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()
  const { addSubmission } = useData()

  const onSubmit = async (formData) => {
    setSubmitting(true)
    try {
      addSubmission({
        type: "contact",
        parentName: formData.name,
        email: formData.email,
        phone: formData.phone || "—",
        message: `${formData.subject ? `[${formData.subject}] ` : ""}${formData.message}`,
      })

      const result = await sendEmail("contact", {
        form_type: "Contact Message",
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "—",
        subject: formData.subject,
        message: formData.message,
      })
      if (result.sent) {
        setStatus("success")
        reset()
        toast({ type: "success", title: "Message sent!", message: "We'll reply within 24 hours." })
      } else {
        setStatus("email-app")
      }
    } catch (err) {
      setStatus("failed")
      toast({ type: "error", title: "Message not sent", message: `Please try again, or call ${PHONE_DISPLAY}.` })
    } finally {
      setSubmitting(false)
    }
  }
  const onError = () => setStatus("invalid")

  return (
    <>
      <SEO
        title="Contact Us"
        path="/contact"
        description="Contact Golden Crown School, Lashibi — call 024 316 9383, email info@goldencrownschool.org, or send a message. Office hours Mon–Fri 7am–5pm."
      />
      <PageBanner
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out any time."
        breadcrumb="Contact"
      />

      {/* Info cards */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#0a1124]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {infoCards.map(({ Icon, title, text, href }) => (
              <div key={title} className="bg-crown-white dark:bg-slate-900 rounded-xl p-6 text-center border border-gray-100 dark:border-slate-700">
                <div className="mx-auto mb-4 h-14 w-14 rounded-full bg-crown-blue text-white flex items-center justify-center">
                  <Icon size={24} />
                </div>
                <h3 className="font-poppins font-semibold text-crown-blue dark:text-crown-gold-light mb-1">{title}</h3>
                {href ? (
                  <a href={href} className="text-sm text-gray-600 dark:text-slate-300 hover:text-crown-blue break-words">{text}</a>
                ) : (
                  <p className="text-sm text-gray-600 dark:text-slate-300">{text}</p>
                )}
              </div>
            ))}
          </div>

          {/* Office hours */}
          <div className="mt-6 bg-crown-blue text-white rounded-xl p-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <Clock className="text-crown-gold" size={28} />
            <div>
              <h3 className="font-poppins font-semibold">Office Hours</h3>
              <p className="text-white/85 text-sm">
                Monday – Friday: 7:00am – 5:00pm &nbsp;|&nbsp; Saturday: 8:00am – 12:00pm
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map + form */}
      <section className="py-16 lg:py-24 bg-crown-white dark:bg-[#0a1124] border-t-2 border-crown-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <div>
            <SectionTitle title="Find Us" center={false} />
            <div className="rounded-2xl overflow-hidden border-4 border-crown-gold shadow-lg">
              <iframe
                title="Golden Crown School location map"
                src={MAP_EMBED_URL}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-crown-blue dark:text-crown-gold-light hover:text-crown-gold"
            >
              <MapPin size={16} /> Get directions (MXM6+VVC, Lashibi)
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          {/* Form */}
          <div>
            <SectionTitle title="Send a Message" center={false} />

            {status === "success" && (
              <div role="status" className="mb-5 flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg px-4 py-3 text-sm">
                <CheckCircle2 size={18} /> Message sent! We'll reply within 24 hours.
              </div>
            )}
            {status === "email-app" && (
              <div role="status" className="mb-5 flex items-start gap-2 bg-crown-gold/15 border border-crown-gold/40 text-crown-blue-dark dark:text-crown-gold-light rounded-lg px-4 py-3 text-sm">
                <Mail size={18} className="shrink-0 mt-0.5" />
                <span>
                  Your email app has opened with your message to {EMAIL}. <strong>Press Send there</strong> to
                  deliver it. If nothing opened, call or WhatsApp{" "}
                  <a className="underline font-semibold" href={telHref()}>{PHONE_DISPLAY}</a>.
                </span>
              </div>
            )}
            {status === "invalid" && (
              <div role="alert" className="mb-5 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
                <AlertCircle size={18} /> Please correct the errors below and try again.
              </div>
            )}
            {status === "failed" && (
              <div role="alert" className="mb-5 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <span>
                  Your message was not sent. Please try again, or call{" "}
                  <a className="underline font-semibold" href={telHref()}>{PHONE_DISPLAY}</a>.
                </span>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit, onError)}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 space-y-4"
            >
              <div>
                <label htmlFor="contact-name" className="text-sm font-medium text-gray-700 dark:text-slate-300">Name <span className="text-red-500">*</span></label>
                <input
                  id="contact-name"
                  autoComplete="name"
                  aria-required="true"
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={`mt-1 ${inputClass}`}
                  {...register("name", { required: "Your name is required" })}
                />
                {errors.name && <span id="contact-name-error" role="alert" className="text-xs text-red-500">{errors.name.message}</span>}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="text-sm font-medium text-gray-700 dark:text-slate-300">Email <span className="text-red-500">*</span></label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    aria-required="true"
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={`mt-1 ${inputClass}`}
                    {...register("email", {
                      required: "Email is required",
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
                    })}
                  />
                  {errors.email && <span id="contact-email-error" role="alert" className="text-xs text-red-500">{errors.email.message}</span>}
                </div>
                <div>
                  <label htmlFor="contact-phone" className="text-sm font-medium text-gray-700 dark:text-slate-300">Phone</label>
                  <input id="contact-phone" type="tel" autoComplete="tel" className={`mt-1 ${inputClass}`} {...register("phone")} />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="text-sm font-medium text-gray-700 dark:text-slate-300">Subject</label>
                <select id="contact-subject" className={`mt-1 ${inputClass}`} defaultValue="General Inquiry" {...register("subject")}>
                  {["General Inquiry", "Admissions", "Fees", "Complaint", "Other"].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="text-sm font-medium text-gray-700 dark:text-slate-300">Message <span className="text-red-500">*</span></label>
                <textarea
                  id="contact-message"
                  rows={5}
                  aria-required="true"
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`mt-1 ${inputClass}`}
                  {...register("message", {
                    required: "Please enter a message",
                    minLength: { value: 20, message: "Message must be at least 20 characters" },
                  })}
                />
                {errors.message && <span id="contact-message-error" role="alert" className="text-xs text-red-500">{errors.message.message}</span>}
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-crown-gold hover:bg-crown-gold-light text-crown-blue-dark font-semibold py-3 rounded-full transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending…" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
