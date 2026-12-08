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

// Photos of Ghanaian and West African pupils, teachers and places (Unsplash
// licence, free to use). They stand in until the school's own photos are
// added. Named staff and parents deliberately get no stock face: see
// StaffCard / TestimonialCard, which show initials instead.
export const IMAGES = {
  // Hero
  hero_bg: "https://images.unsplash.com/photo-1744809463771-dca1b7bf46ac?w=1600&q=80", // schoolchildren walking to school, Accra
  hero_students: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1200&q=80",

  // About
  about_classroom: "https://images.unsplash.com/photo-1567057419565-4349c49d8a04?w=900&q=80",
  about_principal: "https://images.unsplash.com/photo-1744809482817-9a9d4fc280af?w=400&q=80",
  about_students_group: "https://images.unsplash.com/photo-1764738130385-182c58353131?w=900&q=80",

  // Academics
  academic_nursery: "https://images.unsplash.com/photo-1617056239820-8ce90ba48193?w=600&q=80",
  academic_primary: "https://images.unsplash.com/photo-1567057420215-0afa9aa9253a?w=600&q=80",
  academic_jhs: "https://images.unsplash.com/photo-1666281134747-caa676fc2201?w=600&q=80",
  academic_ict: "https://images.unsplash.com/photo-1653566031285-8e198bca09d5?w=600&q=80",

  // Gallery
  gallery_1: "https://images.unsplash.com/photo-1772562179599-f4137b8f18ac?w=600&q=80", // pupils outside a school block
  gallery_2: "https://images.unsplash.com/photo-1698827623362-f10eadf55a18?w=600&q=80", // lesson, hands up
  gallery_3: "https://images.unsplash.com/photo-1473649085228-583485e6e4d7?w=600&q=80",
  gallery_4: "https://images.unsplash.com/photo-1459183885421-5cc683b8dbba?w=600&q=80", // running
  gallery_5: "https://images.unsplash.com/photo-1761604478724-13fe879468cf?w=600&q=80", // KG table work
  gallery_6: "https://images.unsplash.com/photo-1660675134062-7d3bbb340608?w=600&q=80", // drumming in kente
  gallery_7: "https://images.unsplash.com/photo-1761986756905-83a082fef3c3?w=600&q=80", // football
  gallery_8: "https://images.unsplash.com/photo-1751708692623-44fe44b6bcff?w=600&q=80", // kente drummer
  gallery_9: "https://images.unsplash.com/photo-1627556704243-5f0771d90783?w=600&q=80", // graduation
  gallery_10: "https://images.unsplash.com/photo-1759448540391-fef2fa3bb158?w=600&q=80", // Kwame Nkrumah Mausoleum, Accra
  gallery_11: "https://images.unsplash.com/photo-1761048370427-494e01030f97?w=600&q=80",
  gallery_12: "https://images.unsplash.com/photo-1694286068561-3233c946e9be?w=600&q=80", // outdoor reading

  // Staff. Only the Director has a real photo; the others show initials
  // until the school supplies portraits.
  director: "/assets/director.webp",
  staff_1: "",
  staff_2: "",
  staff_3: "",
  staff_4: "",
  staff_5: "",
  staff_6: "",

  // News
  news_1: "https://images.unsplash.com/photo-1660675134062-7d3bbb340608?w=900&q=80",
  news_2: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
  news_3: "https://images.unsplash.com/photo-1697643635403-116830fe9d39?w=600&q=80",

  // Testimonials: initials, not stock faces
  parent_1: "",
  parent_2: "",
  parent_3: "",

  // WhyChooseUs cards
  why_education: "https://images.unsplash.com/photo-1627423896085-e3e694d88e40?w=600&q=80",
  why_teachers: "https://images.unsplash.com/photo-1632215861513-130b66fe97f4?w=600&q=80",
  why_curriculum: "https://images.unsplash.com/photo-1679134015810-9695e7519f57?w=600&q=80",
  why_safe: "https://images.unsplash.com/photo-1620608929452-ccc05381b0f7?w=600&q=80",
  why_awards: "https://images.unsplash.com/photo-1768489038182-7db6980fd841?w=600&q=80",
  why_community: "https://images.unsplash.com/photo-1740986188963-f99c42d5bad4?w=600&q=80",

  // Student Life — clubs
  club_debate: "https://images.unsplash.com/photo-1632932693914-89b90ae3d16d?w=600&q=80",
  club_ict: "https://images.unsplash.com/photo-1653566031471-85365f8d0ae0?w=600&q=80",
  club_drama: "https://images.unsplash.com/photo-1708512935680-50b14c0e703e?w=600&q=80",

  // Student Life — competitions
  compete_bece: "https://images.unsplash.com/photo-1744809495173-217ca4faa8bc?w=600&q=80",
  compete_quiz: "https://images.unsplash.com/photo-1536337005238-94b997371b40?w=600&q=80",
  compete_academic: "https://images.unsplash.com/photo-1687794504223-8bdc02e25ef6?w=600&q=80",

  // About — facilities
  facility_library: "https://images.unsplash.com/photo-1585047438127-a0d18afdc9dc?w=600&q=80",
  facility_computing: "https://images.unsplash.com/photo-1653566031536-4d1b6a9da15e?w=600&q=80",
  facility_classroom: "https://images.unsplash.com/photo-1744809482817-9a9d4fc280af?w=600&q=80",

  // About — achievements
  achieve_bece: "https://images.unsplash.com/photo-1689255170246-9073b4818667?w=600&q=80",
  achieve_quiz: "https://images.unsplash.com/photo-1543689604-6fe8dbcd1f59?w=600&q=80",
  achieve_award: "https://images.unsplash.com/photo-1768489038182-7db6980fd841?w=600&q=80",
  achieve_years: "https://images.unsplash.com/photo-1744809463771-dca1b7bf46ac?w=600&q=80",

  // About — Mission/Vision/Values
  mission_bg: "https://images.unsplash.com/photo-1744809448493-448812255e4d?w=600&q=80",
  vision_bg: "https://images.unsplash.com/photo-1534597422092-8a84f1b45a9c?w=600&q=80",
  values_bg: "https://images.unsplash.com/photo-1786529743813-a40cb232c74b?w=600&q=80",

  // Admissions — steps
  step_form: "https://images.unsplash.com/photo-1585047402745-62c9c8cc3b89?w=600&q=80",
  step_fill: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80",
  step_submit: "https://images.unsplash.com/photo-1744809482817-9a9d4fc280af?w=600&q=80",
  step_exam: "https://images.unsplash.com/photo-1744809495173-217ca4faa8bc?w=600&q=80",
  step_offer: "https://images.unsplash.com/photo-1543689604-6fe8dbcd1f59?w=600&q=80",
  step_register: "https://images.unsplash.com/photo-1744809448493-448812255e4d?w=600&q=80",

  // Parents — fee payment methods
  payment_mobile: "https://images.unsplash.com/photo-1681826291722-70bd7e9e6fc3?w=600&q=80",
  payment_bank: "https://images.unsplash.com/photo-1533234944761-2f5337579079?w=600&q=80",
  payment_person: ASSETS.building,
}

// Every Unsplash photo the site used before the switch to local photos.
// Saved CMS copies in visitors' browsers may still hold these; DataContext
// swaps them for the current defaults on load.
export const RETIRED_STOCK_IDS = [
  "1580582932707-520aed937b7b",
  "1509062522246-3755977927d7",
  "1497633762265-9d179a990aa6",
  "1568602471122-7832951cc4c5",
  "1503676260728-1c00da094a0b",
  "1578916171728-46686eac8d58",
  "1544717305-2782549b5136",
  "1427504494785-3a9ca7044f45",
  "1517694712202-14dd9538aa97",
  "1571260899304-425eee4c7efc",
  "1546410531-bb4caa6b424d",
  "1560785496-3c9d27877182",
  "1588072432836-e10032774350",
  "1605711285791-0219e80e43a3",
  "1573496359142-b8d87734a5a2",
  "1580489944761-15a19d654956",
  "1507003211169-0a1dd7228f2d",
  "1551836022-d5d88e9218df",
  "1472099645785-5658abf4ff4e",
  "1531746020798-e6953c6e8e04",
  "1564517945244-d371c925640b",
  "1475721027785-f74eccf877e2",
  "1514306191717-452ec28c7814",
  "1434030216411-0b793f4b4173",
  "1481627834876-b7833e8f5570",
  "1554224155-6726b3ff858f",
  "1586281380349-632531db7ed4",
  "1507537297578-4c656c5f6590",
  "1521791136064-7986c2920216",
  "1565514020179-026b92b84bb6",
  "1563013544-824ae1b704d3",
  "1501167786227-4cba60f6d58f",
  "1560472354-b33ff0c44a43",
]

// Neutral gray placeholder for <img> onError fallbacks.
export const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='600'%20height='400'%3E%3Crect%20width='600'%20height='400'%20fill='%23e5e7eb'/%3E%3Ctext%20x='50%25'%20y='50%25'%20fill='%239ca3af'%20font-family='sans-serif'%20font-size='20'%20text-anchor='middle'%20dominant-baseline='middle'%3EGolden%20Crown%20School%3C/text%3E%3C/svg%3E"

export const onImgError = (e) => {
  if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG
}
