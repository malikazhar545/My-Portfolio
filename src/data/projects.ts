export type Project = {
  id: string

  number: string

  title: string

  url: string

  category: string

  filter: "UI/UX" | "WordPress" | "Web Design"

  year: string

  role: string

  tools: string[]

  summary: string

  detail: string

  accent: string

  featured: boolean

  previewImage: string

  previewStyle: "flat" | "device"
}

// Public Vynuro portfolio order, verified 2026-12-04. Copy is scoped to my design role.

export const projects: Project[] = [
  {
    id: "resolveai",

    number: "01",

    title: "ResolveAI",

    url: "https://resolveai.vynuro.tech/",

    category: "SaaS · AI customer support",

    filter: "UI/UX",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the support workspace around readable conversations, visible source citations, an inspectable resolution timeline, and clear approval states for sensitive actions.",

    detail:
      "I designed the support workspace around readable conversations, visible source citations, an inspectable resolution timeline, and clear approval states for sensitive actions.",

    accent: "#2656D8",

    previewImage: "/images/projects/resolveai.png",

    previewStyle: "device",

    featured: true,
  },

  {
    id: "safepay",

    number: "02",

    title: "SafePay",

    url: "https://safepay.vynuro.tech/",

    category: "SaaS · Fintech",

    filter: "UI/UX",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the wallet experience around clear onboarding, balance visibility, transfer confirmation, transaction history, and understandable fraud-risk feedback. The admin interface prioritizes monitoring and review.",

    detail:
      "I designed the wallet experience around clear onboarding, balance visibility, transfer confirmation, transaction history, and understandable fraud-risk feedback. The admin interface prioritizes monitoring and review.",

    accent: "#0E86BE",

    previewImage: "/images/projects/safepay.png",

    previewStyle: "device",

    featured: true,
  },

  {
    id: "inventive-research-group",

    number: "03",

    title: "Inventive Research Group",

    url: "https://inventiveresearchgroup.com/",

    category: "Corporate Website · UI/UX",

    filter: "UI/UX",

    year: "2026",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I redesigned the research website with a premium visual direction, clear service hierarchy, credibility sections, and distinct journeys for research buyers and experts across desktop and mobile.",

    detail:
      "I redesigned the research website with a premium visual direction, clear service hierarchy, credibility sections, and distinct journeys for research buyers and experts across desktop and mobile.",

    accent: "#5B6CF0",

    previewImage: "/images/projects/inventive-research-group.webp",

    previewStyle: "device",

    featured: true,
  },

  {
    id: "provilynx",

    number: "04",

    title: "Provilynx",

    url: "https://provilynx.com/",

    category: "SaaS Website · UI/UX",

    filter: "UI/UX",

    year: "2026",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the marketing experience to make cold-email infrastructure easier to understand, with a dashboard-inspired hero, clear product explanations, pricing hierarchy, and focused sign-up paths.",

    detail:
      "I designed the marketing experience to make cold-email infrastructure easier to understand, with a dashboard-inspired hero, clear product explanations, pricing hierarchy, and focused sign-up paths.",

    accent: "#35A7A0",

    previewImage: "/images/projects/provilynx.webp",

    previewStyle: "device",

    featured: true,
  },

  {
    id: "figma-website-experience-02",

    number: "05",

    title: "ResolveAI — Landing Page Concept",

    url: "https://sculpt-script-07440963.figma.site/",

    category: "UI/UX Concept",

    filter: "UI/UX",

    year: "2026",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed this AI support landing-page concept around a realistic chat preview, visible sources, trust signals, and a clear journey from knowledge upload to resolution.",

    detail:
      "I designed this AI support landing-page concept around a realistic chat preview, visible sources, trust signals, and a clear journey from knowledge upload to resolution.",

    accent: "#2656D8",

    previewImage: "/images/projects/figma-website-experience-02.webp",

    previewStyle: "device",

    featured: true,
  },

  {
    id: "influx-communications",

    number: "06",

    title: "Influx Communications",

    url: "https://influx-communication.netlify.app/",

    category: "Creative Website · Web Design",

    filter: "Web Design",

    year: "2026",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the agency website with an energetic visual direction, clear service presentation, responsive layouts, and a consistent brand experience.",

    detail:
      "I designed the agency website with an energetic visual direction, clear service presentation, responsive layouts, and a consistent brand experience.",

    accent: "#0E86BE",

    previewImage: "/images/projects/influx-communications.webp",

    previewStyle: "device",

    featured: true,
  },

  {
    id: "salesgenz",

    number: "07",

    title: "SalesGenz",

    url: "https://great-santa-53961846.figma.site/",

    category: "Agency Website · UI/UX Design",

    filter: "UI/UX",

    year: "2026",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed a conversion-focused agency experience around an animated calendar hero, proof points, an onboarding timeline, and clear service and pricing sections that guide visitors toward booking a call.",

    detail:
      "I designed a conversion-focused agency experience around an animated calendar hero, proof points, an onboarding timeline, and clear service and pricing sections that guide visitors toward booking a call.",

    accent: "#5B6CF0",

    previewImage: "/images/projects/salesgenz.webp",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "farooka-pos",

    number: "08",

    title: "Farooka POS",

    url: "https://shop.farooka.com/",

    category: "SaaS · Retail POS",

    filter: "UI/UX",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the retail interface around fast billing, clear stock information, customer and supplier ledgers, and readable business reports, with an accessible English and Urdu experience.",

    detail:
      "I designed the retail interface around fast billing, clear stock information, customer and supplier ledgers, and readable business reports, with an accessible English and Urdu experience.",

    accent: "#35A7A0",

    previewImage: "/images/projects/farooka-pos.png",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "molly-thurmann",

    number: "09",

    title: "Molly Thurmann",

    url: "https://mollythurmann.com/",

    category: "Author Website · WordPress",

    filter: "WordPress",

    year: "2026",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed a clean editorial experience that gives the books, author story, and discovery paths a clear hierarchy with readable typography and intentional spacing.",

    detail:
      "I designed a clean editorial experience that gives the books, author story, and discovery paths a clear hierarchy with readable typography and intentional spacing.",

    accent: "#2656D8",

    previewImage: "/images/projects/molly-thurmann.webp",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "am-dusk",

    number: "10",

    title: "A. M. Dusk Author Website",

    url: "https://amduskauthor.com/",

    category: "Author Website · WordPress",

    filter: "WordPress",

    year: "2026",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed an atmospheric author experience that balances book-focused storytelling with readable content, clear navigation, and responsive presentation.",

    detail:
      "I designed an atmospheric author experience that balances book-focused storytelling with readable content, clear navigation, and responsive presentation.",

    accent: "#0E86BE",

    previewImage: "/images/projects/am-dusk.webp",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "az-manpower",

    number: "11",

    title: "AZ Manpower",

    url: "https://azmanpower.com/",

    category: "Recruitment Website · WordPress",

    filter: "WordPress",

    year: "2025",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the recruitment website around service discovery, industry information, and clear enquiry journeys for employers and candidates.",

    detail:
      "I designed the recruitment website around service discovery, industry information, and clear enquiry journeys for employers and candidates.",

    accent: "#5B6CF0",

    previewImage: "/images/projects/az-manpower.webp",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "pure-wellness",

    number: "12",

    title: "Pure Miami Wellness",

    url: "https://purewellnesmia.com/",

    category: "E-commerce · Wellness",

    filter: "WordPress",

    year: "2026",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed a wellness storefront with clear product browsing, supporting information, and responsive layouts that help visitors move confidently through the catalogue.",

    detail:
      "I designed a wellness storefront with clear product browsing, supporting information, and responsive layouts that help visitors move confidently through the catalogue.",

    accent: "#35A7A0",

    previewImage: "/images/projects/pure-wellness.webp",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "legacy-counselling-network",

    number: "13",

    title: "Legacy Counselling Network",

    url: "http://legacycounsellingnetwork.com/",

    category: "Consultancy Website · WordPress",

    filter: "WordPress",

    year: "2025",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the information structure and visual experience to make education, counselling, international opportunities, and enquiry paths easier to explore.",

    detail:
      "I designed the information structure and visual experience to make education, counselling, international opportunities, and enquiry paths easier to explore.",

    accent: "#2656D8",

    previewImage: "/images/projects/legacy-counselling-network.webp",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "rideflow-atlanta",

    number: "14",

    title: "RideFlow Atlanta",

    url: "https://rideflowatl.com/",

    category: "Custom Web",

    filter: "Web Design",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the rental website to help rideshare drivers understand the offer quickly, compare the essentials, and reach the sign-up path from their phones.",

    detail:
      "I designed the rental website to help rideshare drivers understand the offer quickly, compare the essentials, and reach the sign-up path from their phones.",

    accent: "#0E86BE",

    previewImage: "/images/projects/rideflow-atlanta.png",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "zedsource",

    number: "15",

    title: "ZedSource",

    url: "https://zedsource.com/",

    category: "Custom Web",

    filter: "Web Design",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the corporate experience around a clear service story, proof-point cards, familiar tool references, and consultation paths for buyers exploring offshore teams.",

    detail:
      "I designed the corporate experience around a clear service story, proof-point cards, familiar tool references, and consultation paths for buyers exploring offshore teams.",

    accent: "#5B6CF0",

    previewImage: "/images/projects/zedsource.png",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "leading-trade-center",

    number: "16",

    title: "Leading Trade Center",

    url: "https://leadingtradecenter.com/",

    category: "E-commerce",

    filter: "Web Design",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the fragrance shopping experience around brand and category discovery, clear product presentation, and a consistent visual hierarchy across the storefront.",

    detail:
      "I designed the fragrance shopping experience around brand and category discovery, clear product presentation, and a consistent visual hierarchy across the storefront.",

    accent: "#35A7A0",

    previewImage: "/images/projects/leading-trade-center.png",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "farooka-store",

    number: "17",

    title: "Farooka Store",

    url: "https://farooka.com/",

    category: "E-commerce",

    filter: "WordPress",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the marketplace browsing experience to bring multiple categories, product offers, and navigation into a clear, responsive shopping journey.",

    detail:
      "I designed the marketplace browsing experience to bring multiple categories, product offers, and navigation into a clear, responsive shopping journey.",

    accent: "#2656D8",

    previewImage: "/images/projects/farooka-store.png",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "dreamco-bathrooms",

    number: "18",

    title: "DreamCo Bathrooms",

    url: "https://dreamcobathrooms.ie/",

    category: "WordPress",

    filter: "WordPress",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the renovation website to connect service information and project photography with clear free-quote calls to action across desktop and mobile.",

    detail:
      "I designed the renovation website to connect service information and project photography with clear free-quote calls to action across desktop and mobile.",

    accent: "#0E86BE",

    previewImage: "/images/projects/dreamco-bathrooms.png",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "regenevise",

    number: "19",

    title: "Regenevise",

    url: "https://regenevise.com/",

    category: "WordPress",

    filter: "WordPress",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the service website around understandable treatment information, specialist discovery, and a clear route to virtual consultation booking.",

    detail:
      "I designed the service website around understandable treatment information, specialist discovery, and a clear route to virtual consultation booking.",

    accent: "#5B6CF0",

    previewImage: "/images/projects/regenevise.png",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "ny-practice-partner",

    number: "20",

    title: "NY Practice Partner",

    url: "https://nypracticepartner.us/",

    category: "WordPress",

    filter: "WordPress",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the medical billing website to organize services, specialties, and pricing into a clear journey for physician practices evaluating support.",

    detail:
      "I designed the medical billing website to organize services, specialties, and pricing into a clear journey for physician practices evaluating support.",

    accent: "#35A7A0",

    previewImage: "/images/projects/ny-practice-partner.png",

    previewStyle: "device",

    featured: false,
  },

  {
    id: "9055-se-eola-hills-rd",

    number: "21",

    title: "9055 SE Eola Hills Rd",

    url: "https://9055eolahills.com/",

    category: "WordPress",

    filter: "WordPress",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed a premium property experience with a full-screen hero, key property facts, story-led sections, a photo gallery, amenities, and clear private-tour calls to action.",

    detail:
      "I designed a premium property experience with a full-screen hero, key property facts, story-led sections, a photo gallery, amenities, and clear private-tour calls to action.",

    accent: "#2656D8",

    previewImage: "/images/projects/9055-se-eola-hills-rd.png",

    previewStyle: "flat",

    featured: false,
  },

  {
    id: "taabeer",

    number: "22",

    title: "TAABEER",

    url: "https://taabeer.co.uk/",

    category: "WordPress",

    filter: "WordPress",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I designed the luxury brand experience with deep green and gold, editorial typography, heritage storytelling, and navigation across five curated Arts: Wear, Living, Expression, Adornment, and Antiques.",

    detail:
      "I designed the luxury brand experience with deep green and gold, editorial typography, heritage storytelling, and navigation across five curated Arts: Wear, Living, Expression, Adornment, and Antiques.",

    accent: "#0E86BE",

    previewImage: "/images/projects/taabeer.png",

    previewStyle: "flat",

    featured: false,
  },

  {
    id: "provilynx-uiux-design",

    number: "23",

    title: "Provilynx – Cold Outreach Website UI/UX Design",

    url: "https://provilynx.com/",

    category: "Website UI/UX Design",

    filter: "UI/UX",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I led the marketing website UI/UX design, mapping the journey from problem to solution to pricing and designing responsive screens, dashboard illustrations, cards, buttons, and a consistent visual system.",

    detail:
      "I led the marketing website UI/UX design, mapping the journey from problem to solution to pricing and designing responsive screens, dashboard illustrations, cards, buttons, and a consistent visual system.",

    accent: "#5B6CF0",

    previewImage: "/images/projects/provilynx-uiux-design.png",

    previewStyle: "flat",

    featured: false,
  },

  {
    id: "irg-uiux-redesign",

    number: "24",

    title: "Inventive Research Group – UI/UX Redesign",

    url: "https://inventiveresearchgroup.com/",

    category: "Website UI/UX Design",

    filter: "UI/UX",

    year: "",

    role: "Senior UI/UX Designer",

    tools: [
      "UI/UX Design",

      "Responsive Design",

      "Visual Design",
    ],

    summary:
      "I led the website UI/UX redesign around two audiences: research buyers and experts joining the panel. The design combines a premium hero, credibility sections, panel discovery, and consistent desktop and mobile components.",

    detail:
      "I led the website UI/UX redesign around two audiences: research buyers and experts joining the panel. The design combines a premium hero, credibility sections, panel discovery, and consistent desktop and mobile components.",

    accent: "#35A7A0",

    previewImage: "/images/projects/irg-uiux-redesign.png",

    previewStyle: "flat",

    featured: false,
  },
]

export const getProject = (id?: string) => projects.find((p) => p.id === id)

export const getNextProject = (id: string) => {
  const index = projects.findIndex((p) => p.id === id)

  return projects[(index + 1) % projects.length]
}
