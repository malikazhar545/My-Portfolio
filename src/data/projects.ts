import salesgenzDark from '../imports/salesgenz-dark.jpg'

export type Project = {
  id: string
  number: string
  title: string
  url: string
  secondaryUrl?: string
  secondaryLabel?: string
  category: string
  filter: 'UI/UX' | 'WordPress' | 'Web Design'
  year: string
  role: string
  tools: string[]
  status?: string
  summary: string
  detail: string
  accent: string
  ownershipNote?: string
  launchNote?: string
  featured?: boolean
  /** Capture the live site in this colour scheme (the site must honour prefers-color-scheme). */
  previewTheme?: 'light' | 'dark'
  /** Saved screenshot shown if the live capture can't be fetched. */
  previewImage?: string
}

export const projects: Project[] = [
  {
    id: 'inventive-research-group',
    number: '01',
    title: 'Inventive Research Group',
    url: 'https://inventiveresearchgroup.com/',
    secondaryUrl: 'https://cable-cable-92434782.figma.site/',
    secondaryLabel: 'View original Figma design',
    category: 'Corporate Website · UI/UX',
    filter: 'UI/UX',
    year: '2026',
    role: 'UI/UX & Graphic Designer',
    tools: ['Figma', 'Web UI', 'Mobile UI'],
    status: 'Designed in Figma · Now live',
    summary:
      'A complete modern redesign for a B2B market research company, designed in Figma and launched live across web and mobile experiences.',
    detail:
      'The redesign gives the company a stronger digital presence through clear service communication, modern layouts, visual consistency, and responsive user journeys. The interface was designed in Figma and later developed and published as the live Inventive Research Group website.',
    accent: '#2656D8',
    launchNote:
      'The original Figma design became the live Inventive Research Group website. The production build may contain development-led adjustments made after design delivery.',
    featured: true,
  },
  {
    id: 'salesgenz',
    number: '02',
    title: 'SalesGenz',
    url: 'https://great-santa-53961846.figma.site/',
    category: 'Agency Website · UI/UX Design',
    filter: 'UI/UX',
    year: '2026',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Web UI', 'Responsive Design'],
    status: 'Designed in Figma · Live on Figma Sites',
    summary:
      'A conversion-focused website for a done-for-you outbound sales agency, built around one clear promise: a calendar filled with qualified meetings.',
    detail:
      'The interface turns a complex outbound service (email infrastructure, ICP research, sequences, and phone outreach) into a simple story. An animated calendar hero, proof-point stats, a day-by-day onboarding timeline, and clear service, industry, and pricing sections guide B2B buyers toward booking a call.',
    accent: '#5B6CF0',
    // The design is dark-mode first, so the preview shows it that way.
    previewTheme: 'dark',
    previewImage: salesgenzDark,
  },
  {
    id: 'provilynx',
    number: '03',
    title: 'Provilynx',
    url: 'https://provilynx.com/',
    secondaryUrl: 'https://broom-pouch-91818502.figma.site/',
    secondaryLabel: 'View original Figma design',
    category: 'SaaS Website · UI/UX Design',
    filter: 'UI/UX',
    year: '2026',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Responsive Web Design', 'Visual System'],
    status: 'Designed in Figma · Client-approved · Now live',
    summary:
      'A client-approved SaaS website designed in Figma and successfully transformed into a live digital product.',
    detail:
      'Designed the original Provilynx website interface in Figma, establishing the visual direction, page hierarchy, responsive presentation, and conversion-focused structure. The client approved the design, and it was later developed and launched as the live Provilynx website.',
    accent: '#0E86BE',
    launchNote:
      'The original Figma design was approved by the client and became the live Provilynx website. The production build may contain development-led adjustments made after design delivery.',
  },
  {
    id: 'figma-concept-two',
    number: '04',
    title: 'Figma Website Experience 02',
    url: 'https://sculpt-script-07440963.figma.site/',
    category: 'UI/UX · Web Design',
    filter: 'UI/UX',
    year: '2026',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Web UI', 'Prototyping'],
    summary:
      'A polished interface concept exploring modern layout systems, responsive composition, and purposeful visual rhythm.',
    detail:
      'The project focuses on creating a strong first impression while keeping navigation, content structure, and conversion areas easy to understand.',
    accent: '#0A1B3D',
  },
  {
    id: 'molly-thurmann',
    number: '05',
    title: 'Molly Thurmann',
    url: 'https://mollythurmann.com/',
    category: 'Author Website · WordPress',
    filter: 'WordPress',
    year: '2026',
    role: 'Web Designer',
    tools: ['WordPress', 'Elementor', 'Responsive Design'],
    summary:
      'A refined author website designed to present books, personal story, and calls to action through a clean editorial experience.',
    detail:
      'The website balances personality and readability, using intentional spacing and clear pathways for visitors to explore the author and published work.',
    accent: '#DFA6B9',
  },
  {
    id: 'am-dusk',
    number: '06',
    title: 'A. M. Dusk Author Website',
    url: 'https://amduskauthor.com/',
    category: 'Author Website · WordPress',
    filter: 'WordPress',
    year: '2026',
    role: 'Web Designer',
    tools: ['WordPress', 'Elementor', 'WooCommerce'],
    summary:
      'An atmospheric author platform with book-focused storytelling, readable content structure, and a professional online presence.',
    detail:
      'The experience was shaped around discovery: introducing the author, featuring books, and creating an expandable foundation for future publishing and store content.',
    accent: '#C59B6D',
  },
  {
    id: 'pure-wellness',
    number: '07',
    title: 'Pure Miami Wellness',
    url: 'https://purewellnesmia.com/',
    category: 'E-commerce · Wellness',
    filter: 'WordPress',
    year: '2026',
    role: 'Web Designer',
    tools: ['WordPress', 'WooCommerce', 'Responsive Design'],
    summary:
      'A structured wellness e-commerce website designed for product discovery, documentation clarity, and responsive browsing.',
    detail:
      'The website organizes a large product catalogue and supporting information into a clear journey, with emphasis on trust, navigation, and mobile usability.',
    accent: '#72B7A5',
  },
  {
    id: 'influx-communications',
    number: '08',
    title: 'Influx Communications',
    url: 'https://influx-communication.netlify.app/',
    category: 'Creative Website · Web Design',
    filter: 'Web Design',
    year: '2026',
    role: 'Web Designer',
    tools: ['UI Design', 'Responsive Layout', 'Visual Direction'],
    summary:
      'A communication-focused website with energetic visual direction, modern section transitions, and strong brand presentation.',
    detail:
      'The concept connects services and locations through an engaging digital layout while maintaining clear content paths and a professional tone.',
    accent: '#EF5A37',
  },
  {
    id: 'az-manpower',
    number: '09',
    title: 'AZ Manpower',
    url: 'https://azmanpower.com/',
    category: 'Recruitment Website · Web Design',
    filter: 'Web Design',
    year: '2025',
    role: 'Web Designer',
    tools: ['WordPress', 'Business Website', 'Responsive Design'],
    summary:
      'A service-led recruitment website structured around industries, hiring solutions, and clear business enquiries.',
    detail:
      'The project brings together recruitment services, company information, and candidate pathways in a straightforward business-focused website.',
    accent: '#D8A031',
    ownershipNote:
      'The live website is managed by its current owner and may have changed after design delivery.',
  },
  {
    id: 'legacy-counselling-network',
    number: '10',
    title: 'Legacy Counselling Network',
    url: 'http://legacycounsellingnetwork.com/',
    category: 'Consultancy Website · Web Design',
    filter: 'Web Design',
    year: '2025',
    role: 'Web Designer',
    tools: ['WordPress', 'Information Architecture', 'Responsive Design'],
    summary:
      'A consultancy website presenting education, counselling, international opportunities, and enquiry pathways.',
    detail:
      'The design organizes a broad set of services into accessible sections while maintaining a clear professional identity and contact journey.',
    accent: '#35A7A0',
    ownershipNote:
      'The live website is managed by its current owner and may have changed after design delivery.',
  },
]

export const getProject = (id?: string) => projects.find((p) => p.id === id)

export const getNextProject = (id: string) => {
  const i = projects.findIndex((p) => p.id === id)
  return projects[(i + 1) % projects.length]
}
