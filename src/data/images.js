// Central image URL map. Asset paths point to real school files in /public/assets.
// Optimised WebP copies; the original large files stay in /public/assets
// because saved CMS data in visitors' browsers may still point at them.
export const ASSETS = {
  badge: "/assets/badge-512.webp", // 68 kB (original PNG was 1.4 MB)
  badgeSmall: "/assets/badge-128.webp", // 8 kB, for icons up to ~64px
  building: "/assets/building-1280.webp",
  buildingSrcSet: "/assets/building-768.webp 768w, /assets/building-1280.webp 1280w",
  director: "/assets/director2.webp",
}

export const IMAGES = {
  // Hero
  hero_bg: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80",
  hero_students: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80",

  // About
  about_classroom: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=900&q=80",
  about_principal: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
  about_students_group: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&q=80",

  // Academics
  academic_nursery: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600&q=80",
  academic_primary: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80",
  academic_jhs: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
  academic_ict: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",

  // Gallery
  gallery_1: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
  gallery_2: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
  gallery_3: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
  gallery_4: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
  gallery_5: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80",
  gallery_6: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",
  gallery_7: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
  gallery_8: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80",
  gallery_9: "https://images.unsplash.com/photo-1560785496-3c9d27877182?w=600&q=80",
  gallery_10: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
  gallery_11: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&q=80",
  gallery_12: "https://images.unsplash.com/photo-1605711285791-0219e80e43a3?w=600&q=80",

  // Staff
  director: "/assets/director.webp",
  staff_1: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=300&q=80",
  staff_2: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80",
  staff_3: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80",
  staff_4: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  staff_5: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&q=80",
  staff_6: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",

  // News
  news_1: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
  news_2: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
  news_3: "https://images.unsplash.com/photo-1560785496-3c9d27877182?w=600&q=80",

  // Testimonials / parents
  parent_1: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80",
  parent_2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  parent_3: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",

  // WhyChooseUs cards
  why_education: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
  why_teachers: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
  why_curriculum: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
  why_safe: "https://images.unsplash.com/photo-1564517945244-d371c925640b?w=600&q=80",
  why_awards: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80",
  why_community: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",

  // Student Life — clubs
  club_debate: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80",
  club_ict: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
  club_drama: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=600&q=80",

  // Student Life — competitions
  compete_bece: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
  compete_quiz: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
  compete_academic: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&q=80",

  // About — facilities
  facility_library: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
  facility_computing: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
  facility_classroom: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80",

  // About — achievements
  achieve_bece: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
  achieve_quiz: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
  achieve_award: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80",
  achieve_years: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",

  // About — Mission/Vision/Values
  mission_bg: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
  vision_bg: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
  values_bg: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",

  // Admissions — steps
  step_form: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
  step_fill: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=80",
  step_submit: "https://images.unsplash.com/photo-1507537297578-4c656c5f6590?w=600&q=80",
  step_exam: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
  step_offer: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80",
  step_register: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=600&q=80",

  // Admissions — uniform
  uniform_boys_primary: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
  uniform_girls_primary: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
  uniform_boys_jhs: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80",
  uniform_girls_jhs: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",

  // Parents — fee payment methods
  payment_mobile: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
  payment_bank: "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=600&q=80",
  payment_person: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80",
}

// Neutral gray placeholder for <img> onError fallbacks.
export const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='600'%20height='400'%3E%3Crect%20width='600'%20height='400'%20fill='%23e5e7eb'/%3E%3Ctext%20x='50%25'%20y='50%25'%20fill='%239ca3af'%20font-family='sans-serif'%20font-size='20'%20text-anchor='middle'%20dominant-baseline='middle'%3EGolden%20Crown%20School%3C/text%3E%3C/svg%3E"

export const onImgError = (e) => {
  if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG
}
