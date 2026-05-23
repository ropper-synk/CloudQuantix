export type ProjectCategory =
  | "websites"
  | "android"
  | "desktop"
  | "ai-desktop"
  | "cloud"

export interface OurProject {
  id: string
  name: string
  description: string
  logo?: string
  url?: string
  tagline?: string
  /** Website cards show text only — no logo image area */
  hideLogo?: boolean
}

export const projectCategoryTabs: {
  id: ProjectCategory
  label: string
}[] = [
  { id: "websites", label: "Websites" },
  { id: "android", label: "Android application" },
  { id: "desktop", label: "Desktop application" },
  { id: "ai-desktop", label: "AI Based Desktop Application" },
  { id: "cloud", label: "Next cloud services" },
]

export const ourProjectsByCategory: Record<ProjectCategory, OurProject[]> = {
  websites: [
    {
      id: "ycis-datacenter",
      name: "YCIS Data & Technology Center",
      tagline: "Yashavantrao Chavan Institute of Science, Satara",
      description:
        "Enterprise data center hosting, digital infrastructure, and technology services for YCIS — secure operations, monitoring, and institutional IT support.",
      url: "https://ycisdatacenter.com/",
      hideLogo: true,
    },
    {
      id: "saakhi",
      name: "Saakhi",
      tagline: "Premium consumer products",
      description:
        "E-commerce and brand website for Saakhi — product catalog, online ordering, and a polished customer experience.",
      url: "https://saakhi.in/",
      hideLogo: true,
    },
    {
      id: "varadvinayak",
      name: "Varadvinayak Fisheries",
      tagline: "Agriculture & fisheries services",
      description:
        "Business website showcasing premium seafood, fisheries operations, and agriculture services with a strong regional brand presence.",
      url: "https://varadvinayakfisheries.in/",
      hideLogo: true,
    },
    {
      id: "naad-brahma",
      name: "Naad Brahma · Naddhyas",
      tagline: "Music education & cultural arts",
      description:
        "Website for a music institute — class schedules, programs, and cultural branding rooted in Indian classical music tradition.",
      url: "https://naddhyas.org/",
      hideLogo: true,
    },
  ],
  android: [
    {
      id: "shahaji-tour",
      name: "Shahaji Tour",
      tagline: "Shahaji Tours and Travels · Bus booking",
      description:
        "Android bus booking application for Shahaji Tours and Travels — search routes, reserve seats, and manage travel bookings on the go.",
      logo: "/projects/shahaji-tour.png",
    },
  ],
  desktop: [
    {
      id: "nexora-erp",
      name: "Nexora ERP",
      tagline: "ERP Desktop Application · Built with Tuari Framework",
      description:
        "Desktop ERP system for finance, inventory, HR, and operations — modular enterprise software with analytics and reporting.",
      logo: "/projects/nexora-erp.png",
    },
  ],
  "ai-desktop": [
    {
      id: "miya-model",
      name: "Miya Model",
      tagline: "AI Based Desktop Application",
      description:
        "Generative AI automation for task execution — intelligent desktop workflows that plan, run, and complete business tasks with AI.",
      logo: "/projects/miya-model.png",
    },
  ],
  cloud: [
    {
      id: "next-cloud",
      name: "Next Cloud",
      tagline: "Self-hosted file storage",
      description:
        "Self-hosted Nextcloud deployment for secure file sync, sharing, and collaboration — your data stays on infrastructure you control.",
      logo: "/projects/nextcloud.png",
    },
  ],
}
