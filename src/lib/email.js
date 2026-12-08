import emailjs from "@emailjs/browser"
import { EMAIL } from "../data/contact"

// EmailJS configuration is read from Vite env vars (VITE_EMAILJS_*).
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const CONTACT_TEMPLATE = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE
const ADMISSION_TEMPLATE = import.meta.env.VITE_EMAILJS_ADMISSION_TEMPLATE

export const isEmailConfigured = Boolean(SERVICE_ID && PUBLIC_KEY)

const prettyKey = (key) => key.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase())

// Opens the visitor's email app with the form contents filled in, addressed
// to the school. Used when online sending is not set up, so a message is
// never silently lost.
function openEmailDraft(templateKind, params) {
  const subject =
    templateKind === "admission"
      ? `Admission application: ${params.student_name || ""} (${params.ref_number || ""})`
      : `Website enquiry: ${params.subject || "General Inquiry"}`
  const body = Object.entries(params)
    .filter(([key, value]) => key !== "form_type" && value && value !== "—")
    .map(([key, value]) => `${prettyKey(key)}: ${value}`)
    .join("\n")
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// Sends a form by EmailJS.
// Resolves { sent: true } when the school has received it, or
// { sent: false, viaEmailApp: true } when the visitor's email app was opened
// instead and they still need to press Send. Rejects if sending failed.
export async function sendEmail(templateKind, params) {
  const templateId = templateKind === "admission" ? ADMISSION_TEMPLATE : CONTACT_TEMPLATE

  if (!isEmailConfigured || !templateId) {
    if (import.meta.env.DEV) {
      console.warn("[EmailJS] Not configured: opening the visitor's email app instead. Add VITE_EMAILJS_* keys to send directly.")
    }
    openEmailDraft(templateKind, params)
    return { sent: false, viaEmailApp: true }
  }

  await emailjs.send(SERVICE_ID, templateId, params, { publicKey: PUBLIC_KEY })
  return { sent: true }
}
