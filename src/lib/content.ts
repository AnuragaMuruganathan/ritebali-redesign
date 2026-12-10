// Content taken from ritebali.com (Dec 2026). Copy uses only glyphs present in the Rector font file.

export const WA_NUMBER = "6282236659949";
export const wa = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
export const BOOK_CLASS_URL = "https://taubaligroup.gymmasteronline.com/portal/account/book/class/schedule";
export const SCHEDULE_PDF = "https://drive.google.com/file/d/1Q-yvl_YAj3rFKJxoJmtUN7V5kgv6QaIp/view?usp=drive_link";
export const MEMBERSHIP_PDF = "https://drive.google.com/file/d/1HOd8QBHwsFl0A8zyTVZUBPrYnVV1ODB9/view?usp=drive_link";
export const BENEFITS_PDF = "https://drive.google.com/file/d/1CQBZxNYNqssrga0MiNdxzqXVpCujdnpO/view?usp=drive_link";
export const INSTAGRAM = "https://www.instagram.com/rite.bali/";
export const LINKEDIN = "https://www.linkedin.com/company/rite-bali/";
export const EMAIL = "contact@ritebali.com";
export const MAPS =
  "https://www.google.com/maps/place/RITE+Gym/@-8.6490964,115.1229687,19.51z/data=!4m6!3m5!1s0x2dd239005397d68d:0xbe45039b22b8a04a!8m2!3d-8.6491262!4d115.123006";

export const NAV = [
  { id: "club", label: "Club" },
  { id: "memberships", label: "Memberships" },
  { id: "benefits", label: "Benefits" },
  { id: "classes", label: "Classes" },
  { id: "coaches", label: "Coaches" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const CLUB = [
  {
    key: "gym",
    name: "Gym",
    tagline: "State-of-the-art facilities",
    text: "Eight training rooms, from The Arena and The Chamber to The Strike Lab, The Booty Room and the rooftop Power Den.",
    chips: ["Technogym machines", "Boxing area", "Rooftop functional zone", "Yoga and Pilates room", "Stretching area"],
    images: [
      { name: "club-gym", alt: "RITE main gym floor with strength machines" },
      { name: "slide1", alt: "Open-air training floor at RITE Bali" },
      { name: "gym-tread", alt: "Member running on a treadmill" },
    ],
  },
  {
    key: "recovery",
    name: "Recovery",
    tagline: "Between jungle and concrete",
    text: "A spa built for muscle recovery, detox and calm after training, wrapped in a Japanese-inspired garden.",
    chips: ["12-metre pool", "Ice bath", "Hot plunge", "Steam room", "Finnish sauna"],
    images: [
      { name: "club-recovery", alt: "Aerial view of the RITE recovery pool and loungers" },
      { name: "rec-ice", alt: "Cold plunge ice bath surrounded by greenery" },
      { name: "rec-sauna", alt: "Wooden Finnish sauna" },
    ],
  },
  {
    key: "cafe",
    name: "Cafe",
    tagline: "Holistic performance and recovery",
    text: "Protein smoothies, fresh healthy dishes, coffee, tea and juices, served in a calm lounge with a library of design and sport books.",
    chips: ["Protein smoothies", "Coffee and tea", "Fresh dishes", "Laptop friendly"],
    images: [
      { name: "club-cafe", alt: "RITE café and lounge with pendant lights" },
      { name: "cafe-liquid", alt: "Protein shake being prepared" },
      { name: "cafe-coffee", alt: "Latte on a wooden table" },
    ],
  },
  {
    key: "lab",
    name: "The Lab",
    tagline: "Future-driven performance",
    text: "Training guided by data. A 3D body scan and an intelligent treadmill read your composition, posture and progress.",
    chips: ["3D body scan", "Intelligent treadmill", "Body composition", "Posture analysis"],
    images: [
      { name: "club-lab", alt: "Neon wireframe runner artwork in The Lab" },
      { name: "lab-scan", alt: "3D body scan platform" },
      { name: "lab-hero", alt: "The Lab entrance lit at night" },
    ],
  },
] as const;

export const PLANS = [
  { name: "Day Pass", price: "500.000", perks: ["Gym and Recovery all day", "Classes included"] },
  { name: "3-Day Pass", price: "1.200.000", perks: ["Three consecutive days", "Gym, Recovery and Classes"] },
  { name: "Weekly", price: "1.900.000", perks: ["Gym and Recovery", "Classes included"] },
  { name: "2-Week", price: "2.600.000", perks: ["Gym and Recovery", "Classes included"] },
  { name: "4-Week", price: "3.200.000", perks: ["Gym, Recovery and Classes", "Partner program"] },
  { name: "12-Week", price: "7.800.000", perks: ["Gym, Recovery and Classes", "Partner program"] },
  { name: "26-Week", price: "14.700.000", perks: ["Gym, Recovery and Classes", "Partner program"] },
  { name: "Yearly", price: "27.900.000", perks: ["Everything included", "The Lab session every two months"] },
] as const;

export const BENEFITS = [
  {
    name: "KITAS and work permit",
    text: "KITAS and work permit holders receive extended access, with more time to train, recover and return.",
    image: { name: "ben-kitas", alt: "Are you a KITAS holder? artwork" },
  },
  {
    name: "The RITE Referral",
    text: "Refer a new or returning member and get added membership days plus a coffee or coconut. They get five extra days.",
    image: { name: "ben-referral", alt: "RITE Referral artwork" },
  },
  {
    name: "Built in Duos",
    text: "Bring up to two first-time guests a month, for active members with a minimum four-week membership.",
    image: { name: "ben-duos", alt: "Built in Duos artwork" },
  },
  {
    name: "Return to Routine",
    text: "Your weekend routine, refined. Gym, recovery or the full RITE experience at a special day-pass price.",
    image: { name: "ben-routine", alt: "Return to Routine artwork" },
  },
  {
    name: "Plus One Club",
    text: "Special couple pricing for two people to train, recover and share the ritual together.",
    image: { name: "ben-plusone", alt: "Plus One Club artwork" },
  },
] as const;

export const CLASSES = [
  {
    name: "HIIT and Conditioning",
    text: "High-intensity, full-body sessions blending strength, cardio and mobility.",
    list: ["5x5 Metcon Style", "Build and Burn", "HYROX Fundamentals", "HYROX Long Haul", "HYROX Strength", "Heart Rate Conditioning", "Savage Saturday"],
    image: { name: "cls-hiit", alt: "Athlete swinging a kettlebell" },
    image2: { name: "gym-skip", alt: "Skipping rope conditioning in silhouette" },
  },
  {
    name: "Strength",
    text: "Compound movement, calisthenics and power work for every level.",
    list: ["Power Forge", "Push Pull Power", "Calisthenics", "Handstand Fundamentals", "Ab Attack"],
    image: { name: "cls-strength", alt: "Strength class training with a coach" },
    image2: { name: "slide1", alt: "Open-air strength floor" },
  },
  {
    name: "Booty-Focused",
    text: "Glute-focused strength built on hypertrophy principles, from bodyweight to weighted work.",
    list: ["Booty Strength"],
    image: { name: "cls-booty", alt: "Woman training glutes with a dumbbell" },
    image2: { name: "cls-x1", alt: "Lower-body mobility work" },
  },
  {
    name: "Yoga and Mind-Body",
    text: "Strength, flexibility and mindfulness through the mind and body connection.",
    list: ["Vinyasa Flow", "Power Yoga", "Hatha Yoga", "Yin Yoga", "Restore Yoga", "Breathwork", "Sound Bath", "Arm Balance Lab"],
    image: { name: "cls-yogaroof", alt: "Yoga on the rooftop at sunset" },
    image2: { name: "about-duo", alt: "Partner yoga pose" },
  },
  {
    name: "Pilates",
    text: "Controlled mat work and precise activation for a strong, balanced body.",
    list: ["Mat Pilates Abs and Glutes", "Mat Pilates Total Form", "Pilates Strength"],
    image: { name: "cls-pilates", alt: "Pilates class on the mat" },
    image2: { name: "home-05035", alt: "Mat Pilates class in the studio" },
  },
  {
    name: "Martial Arts",
    text: "Power, footwork and smart defence, from fundamentals to advanced rounds.",
    list: ["Boxing", "Muay Thai"],
    image: { name: "cls-boxing", alt: "Boxer in training gloves" },
    image2: { name: "cls-martial", alt: "Boxing gloves on the rack" },
  },
  {
    name: "Mobility",
    text: "Gentle joint work and stretching to move with more ease and control.",
    list: ["Hip Reset", "Upper Body Reset", "Foundation Reset", "Front Splits", "Middle Splits", "Full Body Stretch"],
    image: { name: "cls-yoga", alt: "Seated stretch" },
    image2: { name: "cls-main", alt: "The Sanctuary studio" },
  },
  {
    name: "Running",
    text: "A six kilometre morning run to build speed, endurance and performance.",
    list: ["Run Club"],
    image: { name: "cls-mobility", alt: "RITE run club on the road" },
    image2: { name: "cls-run", alt: "Runner on a treadmill" },
  },
] as const;

export const COACHES = [
  { name: "Alan", role: "MMA and striking", bio: "Professional MMA athlete coaching boxing, Muay Thai, kickboxing, Jiu-Jitsu and karate.", image: "coach-alan" },
  { name: "Ben", role: "Bodybuilding", bio: "Australian bodybuilding expert for muscle gain, fat loss and body transformation.", image: "coach-ben" },
  { name: "Cakti", role: "Boxing and endurance", bio: "National boxing champion coaching boxing, running and endurance work.", image: "coach-cakti" },
  { name: "Megan", role: "HYROX", bio: "International podium athlete building the pace, strength and control HYROX demands.", image: "coach-megan" },
  { name: "Paul", role: "Strength and mobility", bio: "Holistic coach for strength, mobility and lifestyle, with a cheeky attitude.", image: "coach-paul" },
  { name: "Polina", role: "Yoga and Pilates", bio: "Mindful movement, breathwork and meditation for strength and inner harmony.", image: "coach-polina" },
  { name: "Simon", role: "Boxing", bio: "Martial arts world champion delivering technical, energetic boxing for all levels.", image: "coach-simon" },
  { name: "Vena", role: "Yoga", bio: "Certified across styles to improve mobility, prevent injury and find balance.", image: "coach-vena" },
] as const;

export const PT_FOCUS = ["Nutrition", "Bodybuilding", "Cardio", "Yoga", "Mobility", "Boxing"] as const;

export const PILLARS = [
  { name: "Redefining fitness culture", text: "Training as a way of life, beyond limits and trends." },
  { name: "Empowering human potential", text: "Expert guidance and a strong community for lasting change." },
  { name: "Mind and body balance", text: "Health that reaches far beyond physical performance." },
] as const;

export const PARTNERS = [
  "kitch-logo-white-55", "la-maison", "primary-logo-white-1", "la-reserve", "02-main-logo-white", "0", "woods", "red-gunpowder",
  "further-hotel", "masonry", "48cc-logo-white", "logo-open-house", "bar-vera", "alchemy", "riviera", "runamuk", "chop-house",
  "inare-white", "optimist", "arte", "la-lab", "shelter", "mostly", "house-of-sunday", "gather", "blacksand", "kenny-parker",
  "zali", "cafe-kitsune-white", "savaya-white", "sanyook", "giselle", "ashe", "shosan", "desa-kitsune-white", "blu", "miss-yu",
  "origen", "7am-7pm",
] as const;
