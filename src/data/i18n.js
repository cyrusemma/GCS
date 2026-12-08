// Translation dictionary. English (en) is the source of truth.
// Twi (tw) covers the most visible UI chrome (menus, hero, footer).
// NOTE: Twi strings should be reviewed by a native speaker before going to
// production. "Adetɔ"/"Tɔ" (purchase/buy) were replaced for admissions/apply.
export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      aboutUs: "About Us",
      schoolLife: "School Life",
      academics: "Academics",
      admissions: "Admissions",
      studentLife: "Student Life",
      gallery: "Gallery",
      news: "News",
      parents: "Parents",
      staff: "Staff",
      contact: "Contact",
      apply: "Apply Now",
    },
    hero: {
      welcome: "Welcome to",
      school: "Golden Crown School",
      location: "Lashibi, Greater Accra",
      apply: "Apply for Admission",
      learnMore: "Learn More",
    },
    footer: {
      tagline: "Hard Work and Integrity",
      quickLinks: "Quick Links",
      downloads: "Downloads",
      term: "Academic Term",
      newsletter: "Newsletter",
      rights: "All Rights Reserved.",
    },
    cta: {
      heading: "Ready to Join Our School Family?",
      sub: "Applications are open for the {year} academic year.",
      applyOnline: "Apply Online",
      prospectus: "Download Prospectus",
    },
    common: {
      readMore: "Read More",
      viewAll: "View All News",
      viewCalendar: "View Calendar",
      learnMore: "Learn More",
    },
  },
  tw: {
    nav: {
      home: "Fie",
      about: "Yɛn Ho",
      aboutUs: "Yɛn Ho",
      schoolLife: "Sukuu Asetena",
      academics: "Nhomasua",
      admissions: "Sukuu Mu Kɔ",
      studentLife: "Sukuufoɔ Asetena",
      gallery: "Mfonini",
      news: "Nsɛm",
      parents: "Awofoɔ",
      staff: "Adwumayɛfoɔ",
      contact: "Frɛ Yɛn",
      apply: "Kyerɛw Wo Din",
    },
    hero: {
      welcome: "Akwaaba",
      school: "Golden Crown School",
      location: "Lashibi, Greater Accra",
      apply: "Kyerɛw Wo Din Ma Sukuu",
      learnMore: "Sua Pii",
    },
    footer: {
      tagline: "Adwumadenyɛ ne Nokwaredie",
      quickLinks: "Nhyehyɛeɛ",
      downloads: "Nsɛm a Wobɛtwe",
      term: "Sukuu Berɛ",
      newsletter: "Nkrasɛm",
      rights: "Hokwan nyinaa wɔ hɔ.",
    },
    cta: {
      heading: "Wopɛ sɛ Wobɛka Yɛn Sukuu Abusua Ho?",
      sub: "Yɛregye sukuufoɔ foforɔ ma {year} sukuu afe no.",
      applyOnline: "Kyerɛw Wo Din Wɔ Intanɛt So",
      prospectus: "Twe Nhomawura",
    },
    common: {
      readMore: "Kenkan Pii",
      viewAll: "Hwɛ Nsɛm Nyinaa",
      viewCalendar: "Hwɛ Kalɛnda",
      learnMore: "Sua Pii",
    },
  },
}

export const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "tw", label: "TW", name: "Twi" },
]
