// Single source of truth for the school's contact details.
export const PHONE_DISPLAY = "024 316 9383"
export const PHONE_INTL = "+233243169383"
export const WHATSAPP_NUMBER = "233243169383"
export const EMAIL = "info@goldencrownschool.org"
export const MOTTO = "Hard Work and Integrity"

// Location from the school's Plus Code, MXM6+VVC (Lashibi, Greater Accra).
export const MAP_LAT = 5.68466
export const MAP_LNG = -0.03786
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_LAT},${MAP_LNG}&z=17&output=embed`
export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_LAT},${MAP_LNG}`

// Turns a local Ghana number such as "024 316 9383" into a tel: link.
export function telHref(phone = PHONE_DISPLAY) {
  let digits = String(phone).replace(/[^\d+]/g, "")
  if (digits.startsWith("0")) digits = `+233${digits.slice(1)}`
  return `tel:${digits}`
}

export const whatsappHref = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`
