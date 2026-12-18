import type {
  InitiativeItem,
  OfferingCard,
  PillarCard,
  ProjectItem,
  StatementItem,
} from "@/types/nashivra";

export const NASHIVRA_BRAND = {
  name: "NASHIVRA",
  tagline: "ONE VISION. MANY PATHS.",
  supportingHeadline: "Building Ideas. Empowering People. Creating Tomorrow.",
  description:
    "An integrated ecosystem uniting software engineering, practical education, and student-led innovation to solve real-world challenges.",
  domain: "nashivra.com",
  url: "https://nashivra.com",
  logoPath: "/assets/logo/nashivra-logo.jpg",
  whatsapp: {
    display: "+91 863 922 0441",
    digits: "918639220441",
    href: "https://wa.me/918639220441",
    telHref: "tel:+918639220441",
  },
  founder: {
    name: "Naveena Sunkara",
    designation: "Founder & CEO",
    label: "MEET THE FOUNDER",
    heading: "THE VISION BEHIND NASHIVRA.",
    bio: [
      "I started Nashivra to bridge the distance between ambitious ideas and the technical guidance needed to bring them to life.",
      "Our focus is practical: empowering students, educators, and growing organisations with software craft, real-world learning, and space to build.",
    ],
    quote:
      '"One vision can create many possibilities. Nashivra is my journey of turning ideas into meaningful action."',
  },
  social: [
    {
      platform: "Instagram",
      handle: "@_nashivra_",
      href: "https://www.instagram.com/_nashivra_?evlk=bWVtYjAyMjI2Zndw",
    },
    {
      platform: "LinkedIn",
      handle: "Nashivra",
      href: "https://www.linkedin.com/company/145597064/admin/dashboard/",
    },
    {
      platform: "YouTube",
      handle: "@Nashivra",
      href: "http://www.youtube.com/@Nashivra",
    },
  ],
} as const;

/* Page 1 — Core Approach Pillars (distinct from Offerings & Initiatives) */
export const CORE_PILLARS: PillarCard[] = [
  {
    id: "engineering-clarity",
    title: "ENGINEERING CLARITY",
    description:
      "Replacing fragmented digital workflows with reliable websites, web applications, and custom software built around real operational goals.",
  },
  {
    id: "practical-fluency",
    title: "PRACTICAL FLUENCY",
    description:
      "Moving beyond passive theory through hands-on workshops, AI literacy, and structured technical skill development.",
  },
  {
    id: "creative-momentum",
    title: "CREATIVE MOMENTUM",
    description:
      "Giving emerging builders and student teams mentorship, collaborative spaces, and pathways to turn concepts into working prototypes.",
  },
];

/* Page 2 — Domain Pills */
export const OFFER_PILLS = [
  "SOFTWARE & DIGITAL SOLUTIONS",
  "TECHNOLOGY & INNOVATION",
  "EDUCATION & SKILL DEVELOPMENT",
] as const;

/* Page 2 — Business & Organisational Offerings (unique service tracks) */
export const OFFERING_CARDS: OfferingCard[] = [
  {
    id: "web-custom-software",
    name: "DIGITAL & CUSTOM SOFTWARE",
    summary:
      "Tailored engineering for businesses and organisations upgrading their online operations.",
    deliverables: [
      "Website development",
      "Web application development",
      "Custom software & business digital solutions",
    ],
  },
  {
    id: "tech-ai-workshops",
    name: "TECHNOLOGY & AI TRAINING",
    summary:
      "Applied technical workshops helping institutions and teams adopt modern tools with confidence.",
    deliverables: [
      "Technology and AI education",
      "Hands-on technical training",
      "Practical technology awareness",
    ],
  },
  {
    id: "campus-skill-programmes",
    name: "PROGRAMMES & STUDENT TRACKS",
    summary:
      "Structured educational engagements designed alongside schools, colleges, and educators.",
    deliverables: [
      "Educational programmes",
      "Project-based learning & skill development",
      "Student innovation programmes",
    ],
  },
];

/* Page 3 — Approved Principles (no overlap with Hero, About, or Founder) */
export const APPROVED_STATEMENTS: StatementItem[] = [
  {
    id: "craft",
    quote:
      "Dependable digital products begin with clear architecture, thoughtful usability, and engineering tailored to the people who rely on it daily.",
    attribution: "SOFTWARE CRAFT",
    subAttribution: "DIGITAL SOLUTIONS",
  },
  {
    id: "fluency",
    quote:
      "True readiness happens when learners build with real tools, test assumptions together, and apply technology to everyday problems.",
    attribution: "APPLIED LEARNING",
    subAttribution: "EDUCATION & SKILLS",
  },
  {
    id: "agency",
    quote:
      "Every meaningful solution starts with curiosity. Giving young innovators mentorship and a stage turns early concepts into lasting capability.",
    attribution: "STUDENT AGENCY",
    subAttribution: "INNOVATION ECOSYSTEM",
  },
];

/* About Section — Purpose, Vision & Mission (non-duplicative) */
export const ABOUT_CONTENT = {
  eyebrow: "ABOUT NASHIVRA",
  headingStart: "Why we exist &",
  headingBold: "what we're building.",
  body: [
    "Nashivra operates as a multi-disciplinary ecosystem where software delivery, modern technology literacy, and youth innovation reinforce one another.",
    "Rather than treating engineering and education as separate worlds, we connect business problem-solving with campus learning so ideas move smoothly from concept to reality.",
  ],
  vision:
    "A connected ecosystem where businesses thrive digitally and learners gain the practical confidence to build what comes next.",
  mission:
    "Deliver dependable software solutions while expanding access to hands-on AI awareness, technical mentorship, and collaborative innovation.",
} as const;

/* Initiatives Section — Distinct Role of Each of the 5 Initiatives */
export const INITIATIVES: InitiativeItem[] = [
  {
    id: "software",
    name: "NASHIVRA SOFTWARE",
    focus: "Product & Web Engineering",
    description:
      "Our engineering arm dedicated to crafting clean websites, scalable web applications, and bespoke digital tools for growing organisations.",
    outcome: "Focus: Reliable digital architecture & delivery",
  },
  {
    id: "tech",
    name: "NASHIVRA TECH",
    focus: "AI & Emerging Tech Awareness",
    description:
      "Translating fast-moving shifts in artificial intelligence and modern computing into accessible workshops and practical technical sessions.",
    outcome: "Focus: Technology literacy & AI readiness",
  },
  {
    id: "yic",
    name: "NASHIVRA YOUNG INNOVATORS CHALLENGE",
    focus: "Youth Prototyping & Showcase",
    description:
      "Our flagship student challenge guiding young builders from initial problem discovery through collaborative prototyping and project exhibition.",
    outcome: "Focus: Student creativity & real-world projects",
  },
  {
    id: "skill-dev",
    name: "NASHIVRA SKILL DEVELOPMENT",
    focus: "Career & Technical Readiness",
    description:
      "Project-centered training pathways designed to convert classroom fundamentals into demonstrable engineering and problem-solving skills.",
    outcome: "Focus: Project-based capability building",
  },
  {
    id: "education",
    name: "NASHIVRA EDUCATION",
    focus: "Academic Ecosystem Partnerships",
    description:
      "Long-term academic programmes built in partnership with schools, colleges, and educators to embed innovation into everyday learning.",
    outcome: "Focus: Institutional learning integration",
  },
];

export const YOUNG_INNOVATORS_ACTIVITIES = [
  {
    title: "Innovation workshops",
    detail: "Guided sessions introducing design thinking and problem framing.",
  },
  {
    title: "Student participation",
    detail: "Open, collaborative involvement across teams and campuses.",
  },
  {
    title: "Hands-on learning",
    detail: "Learning by testing ideas directly with practical tools.",
  },
  {
    title: "Project development",
    detail: "Turning concepts into structured, demonstrable solutions.",
  },
  {
    title: "Mentorship",
    detail: "Constructive guidance from builders and technical mentors.",
  },
  {
    title: "Collaboration",
    detail: "Peer teamwork across engineering, design, and research.",
  },
  {
    title: "Project exhibitions",
    detail: "Dedicated showcases to present working student builds.",
  },
  {
    title: "Recognition and awards",
    detail: "Celebrating standout student effort, creativity, and execution.",
  },
] as const;

/* Projects Section — Objectives, Features & Current Status */
export const PROJECTS: ProjectItem[] = [
  {
    id: "campusos",
    name: "NASHIVRA CAMPUSOS",
    status: "In Development",
    objective:
      "Unify institutional coordination, academic workflows, and student engagement within one cohesive campus software system.",
    features: [
      "Centralised academic and administrative workflow modules",
      "Structured campus communication and cohort visibility",
      "Modular architecture adaptable for schools and colleges",
    ],
    stageNote: "Status: Concept & Core Architecture in Development",
  },
  {
    id: "learn",
    name: "NASHIVRA LEARN",
    status: "In Development",
    objective:
      "Provide an accessible digital environment for practical technology education, AI awareness, and guided project tracks.",
    features: [
      "Project-based learning modules and technical exercises",
      "Foundational AI and emerging technology learning paths",
      "Progress tracking built around tangible student builds",
    ],
    stageNote: "Status: Platform Design & Curriculum Structuring",
  },
  {
    id: "innovate",
    name: "NASHIVRA INNOVATE",
    status: "Active Initiative",
    objective:
      "Serve as the active ecosystem hub supporting student prototyping, mentorship cycles, and the Young Innovators Challenge.",
    features: [
      "Workshop coordination and collaborative team formation",
      "Mentor check-ins during active project development",
      "Exhibition readiness and project showcase workflows",
    ],
    stageNote: "Status: Active Community & Programme Initiative",
  },
  {
    id: "business-solutions",
    name: "NASHIVRA BUSINESS SOLUTIONS",
    status: "Active Offering",
    objective:
      "Equip businesses and organisations with custom-built websites, web applications, and digital workflows.",
    features: [
      "Modern responsive websites tailored to brand identity",
      "Custom web applications and internal business tooling",
      "End-to-end delivery from architecture to deployment",
    ],
    stageNote: "Status: Active Client & Partner Offering",
  },
];

export const COLLABORATION_CATEGORIES = [
  {
    title: "Business Partnerships",
    description: "Co-build digital initiatives and long-term technical roadmaps.",
  },
  {
    title: "Software Development Projects",
    description: "Commission custom websites, web apps, and business systems.",
  },
  {
    title: "School and College Collaborations",
    description: "Bring hands-on technology and innovation tracks to campus.",
  },
  {
    title: "Educational Programmes",
    description: "Design structured technical curricula for student cohorts.",
  },
  {
    title: "Workshops and Training",
    description: "Host practical AI, software, and skill-building sessions.",
  },
  {
    title: "Innovation Partnerships",
    description: "Mentor, support, or collaborate on student innovation builds.",
  },
] as const;
