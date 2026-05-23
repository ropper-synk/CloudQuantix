import {
  Globe,
  Smartphone,
  Monitor,
  LayoutDashboard,
  ShoppingCart,
  Bot,
  Cloud,
  Code2,
  type LucideIcon,
} from "lucide-react"

export const primaryNavLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
] as const

export const utilityNavLinks = [
  { label: "Our Developers", href: "/#developers" },
  { label: "Contact", href: "/#contact" },
] as const

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
] as const

export const navLinks = [
  ...primaryNavLinks,
  { label: "Our Developers", href: "/#developers" },
  { label: "Contact", href: "/#contact" },
]

export const heroSlides = [
  {
    id: "website",
    title: "Website Development",
    subtitle: "Modern, fast & conversion-focused web experiences",
    gradient: "from-blue-600 via-indigo-600 to-violet-700",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80&auto=format&fit=crop",
  },
  {
    id: "android",
    title: "Android Application Development",
    subtitle: "Native-quality apps with seamless cloud integration",
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    image:
      "https://images.unsplash.com/photo-1512949206165-686d31a50f26?w=1920&q=80&auto=format&fit=crop",
  },
  {
    id: "hosting",
    title: "Hosting & Cloud Solutions",
    subtitle: "Reliable infrastructure to power your digital products",
    gradient: "from-slate-600 via-blue-700 to-indigo-800",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80&auto=format&fit=crop",
  },
  {
    id: "cloud",
    title: "Cloud & Server Solutions",
    subtitle: "Scalable deployments, monitoring & production support",
    gradient: "from-violet-600 via-purple-600 to-indigo-700",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80&auto=format&fit=crop",
  },
  {
    id: "social",
    title: "Social Media Marketing",
    subtitle: "Grow your brand with creative digital campaigns",
    gradient: "from-pink-500 via-rose-500 to-orange-500",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1920&q=80&auto=format&fit=crop",
  },
]

export const serviceCategories = [
  {
    id: "website",
    label: "Website Development",
    sectionId: "service-website",
    description: "Responsive websites, web apps, e-commerce & portfolios.",
    highlight: true,
  },
  {
    id: "android",
    label: "Android Development",
    sectionId: "service-android",
    description: "Business Android apps with modern UI and cloud sync.",
    highlight: true,
  },
  {
    id: "desktop",
    label: "Desktop & ERP",
    sectionId: "service-desktop",
    description: "Desktop software, ERP modules & business automation.",
    highlight: true,
  },
  {
    id: "hosting",
    label: "Hosting Services",
    sectionId: "service-hosting",
    description: "VPS, web hosting & deployment — supporting your apps.",
    highlight: false,
  },
  {
    id: "email",
    label: "Email Hosting",
    sectionId: "service-email",
    description: "Professional domain email for your organization.",
    highlight: false,
  },
  {
    id: "social",
    label: "Social Media Marketing",
    sectionId: "service-social",
    description: "Brand growth through content & campaign strategy.",
    highlight: true,
  },
] as const

export const serviceCards = [
  {
    id: "website",
    title: "Website Development",
    description: "SEO-friendly sites, web portals & custom business applications.",
    tag: "Primary",
    accent: "blue",
  },
  {
    id: "android",
    title: "Android Apps",
    description: "Mobile solutions tailored to your workflows and customers.",
    tag: "Primary",
    accent: "emerald",
  },
  {
    id: "desktop",
    title: "Desktop & ERP",
    description: "Inventory, finance, HR & operations management systems.",
    tag: "Primary",
    accent: "violet",
  },
  {
    id: "software",
    title: "Custom Software",
    description: "End-to-end software design, build, test & deployment.",
    tag: "Primary",
    accent: "indigo",
  },
  {
    id: "hosting",
    title: "Hosting",
    description: "Secure hosting & VPS — available as a supporting service.",
    tag: "Support",
    accent: "slate",
  },
  {
    id: "email",
    title: "Email Hosting",
    description: "Business email on your domain with reliable delivery.",
    tag: "Support",
    accent: "sky",
  },
  {
    id: "social",
    title: "Social Marketing",
    description: "Creative campaigns and consistent brand presence online.",
    tag: "Growth",
    accent: "pink",
  },
]

export const partners = [
  {
    name: "YCIS Data & Technology Center",
    shortName: "YCIS",
    description: "Yashavantrao Chavan Institute of Science, Satara — data center & technology services.",
    logo: "/partners/ycis.png?v=2",
    url: "https://ycisdatacenter.com/",
    accent: "blue",
    glow: "shadow-blue-500/25",
  },
  {
    name: "Varadvinayak Fisheries",
    shortName: "Fisheries",
    description: "Premium fisheries & aquaculture services across Maharashtra.",
    logo: "/partners/varadvinayak.png?v=2",
    url: "https://varadvinayakfisheries.in/",
    accent: "amber",
    glow: "shadow-amber-500/25",
  },
  {
    name: "Saakhi",
    shortName: "Saakhi",
    description: "Premium consumer products & e-commerce brand.",
    logo: "/partners/saakhi.png?v=2",
    url: "https://saakhi.in/",
    accent: "pink",
    glow: "shadow-pink-500/25",
  },
  {
    name: "Naad Brahma · Naddhyas",
    shortName: "Naddhyas",
    description: "Classical music education — Har Ghar Shastriya Sangeet.",
    logo: "/partners/naddhyas.png?v=2",
    url: "https://naddhyas.org/",
    accent: "violet",
    glow: "shadow-violet-500/25",
  },
]

export const rotatingTaglines = [
  "Building Modern Web Experiences",
  "Developing Android & Desktop Applications",
  "Delivering Custom ERP Solutions",
  "Deploying Production-Ready Software",
]

export const platformStats = [
  { label: "Projects Delivered", value: 120, suffix: "+" },
  { label: "Uptime SLA", value: 99.9, suffix: "%", decimals: 1 },
  { label: "Deployments Managed", value: 450, suffix: "+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
]

export interface DevService {
  title: string
  description: string
  icon: LucideIcon
  gradient: string
  href: string
}

export const softwareServices: DevService[] = [
  {
    title: "Website Development",
    description: "Responsive, SEO-friendly websites and web apps built for performance and conversion.",
    icon: Globe,
    gradient: "from-blue-500 to-cyan-500",
    href: "/development",
  },
  {
    title: "Android Applications",
    description: "Native-quality Android apps with modern UI, offline support, and cloud sync.",
    icon: Smartphone,
    gradient: "from-emerald-500 to-teal-500",
    href: "/development/android",
  },
  {
    title: "Desktop Applications",
    description: "Cross-platform desktop software for business operations and productivity.",
    icon: Monitor,
    gradient: "from-violet-500 to-purple-600",
    href: "/development/desktop",
  },
  {
    title: "ERP & Management Systems",
    description: "Custom ERP modules for finance, HR, inventory, and client operations.",
    icon: LayoutDashboard,
    gradient: "from-indigo-500 to-blue-600",
    href: "/development",
  },
  {
    title: "E-Commerce Solutions",
    description: "Scalable online stores with secure payments, catalog, and order management.",
    icon: ShoppingCart,
    gradient: "from-amber-500 to-orange-500",
    href: "/development",
  },
  {
    title: "AI & Automation Systems",
    description: "Intelligent workflows, chatbots, and data-driven automation for your business.",
    icon: Bot,
    gradient: "from-pink-500 to-rose-500",
    href: "/development",
  },
  {
    title: "Cloud Integrated Applications",
    description: "Apps connected to your hosting stack with APIs, monitoring, and secure deployment.",
    icon: Cloud,
    gradient: "from-sky-500 to-blue-600",
    href: "/development",
  },
  {
    title: "Custom Business Software",
    description: "Tailored software aligned with your processes, compliance, and growth goals.",
    icon: Code2,
    gradient: "from-slate-500 to-slate-700",
    href: "/development",
  },
]

export const developers = [
  {
    name: "Saurabh Shinde",
    role: "Hosting & Infrastructure Lead",
    experience: "3+ years",
    bio: "Manages data center operations, server deployment, uptime monitoring, and production hosting environments.",
    skills: ["Linux", "Docker", "AWS", "Hostinger", "Apache", "MySQL", "VPS", "Monitoring", "Next.js", "Node.js", "Java", "Android-Flutter"],
    image: "/developers/saurabh.png",
    github: "#",
    linkedin: "#",
    email: "shindesaurabh0321@gmail.com",
  },
  {
    name: "Rahat Shaikh",
    role: "Software Development Lead",
    experience: "2+ years",
    bio: "Builds websites, Android & desktop applications, ERP systems, and cloud-integrated business software.",
    skills: ["React", "Next.js", "Node.js", "Java", "Android-Flutter", "Linux", "Apache", "Hostinger"],
    image: "/developers/rahat-shaikh.png",
    github: "https://github.com/ropper-synk",
    linkedin: "https://www.linkedin.com/in/rahat672/",
    email: "shezropper@gmail.com",
  },
]

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons"

export const techStack = [
  { name: "React.js", logo: `${DEVICON}/react/react-original.svg`, color: "#61DAFB" },
  { name: "Next.js", logo: `${DEVICON}/nextjs/nextjs-original.svg`, color: "#ffffff" },
  { name: "Node.js", logo: `${DEVICON}/nodejs/nodejs-original.svg`, color: "#68A063" },
  { name: "MongoDB", logo: `${DEVICON}/mongodb/mongodb-original.svg`, color: "#47A248" },
  { name: "Docker", logo: `${DEVICON}/docker/docker-original.svg`, color: "#2496ED" },
  { name: "Linux", logo: `${DEVICON}/linux/linux-original.svg`, color: "#FCC624" },
  { name: "AWS", logo: `${DEVICON}/amazonwebservices/amazonwebservices-plain-wordmark.svg`, color: "#FF9900" },
  { name: "Apache", logo: `${DEVICON}/apache/apache-original.svg`, color: "#D22128" },
  { name: "Java", logo: `${DEVICON}/java/java-original.svg`, color: "#ED8B00" },
  { name: "Spring Boot", logo: `${DEVICON}/spring/spring-original.svg`, color: "#6DB33F" },
  { name: "MySQL", logo: `${DEVICON}/mysql/mysql-original.svg`, color: "#4479A1" },
  { name: "Android", logo: `${DEVICON}/android/android-original.svg`, color: "#3DDC84" },
]

export const whyChooseUsItems = [
  {
    title: "Hosting + Development Under One Roof",
    description: "Deploy, monitor, and evolve your product with the same team that built it.",
  },
  {
    title: "Production-Grade Infrastructure",
    description: "Satara data center with redundant power, backups, and 24/7 operational support.",
  },
  {
    title: "Modern Engineering Stack",
    description: "React, Next.js, Node, Java, Docker, and cloud-native tooling for scalable delivery.",
  },
  {
    title: "Transparent Client Workflow",
    description: "Clear milestones from discovery to deployment with ongoing maintenance options.",
  },
]

export const testimonials = [
  {
    quote:
      "CloudQuantix built our online presence and manages our hosting — professional, responsive, and always on time.",
    author: "Naddyas Music Class",
    role: "Music Education · Satara",
    accent: "emerald",
    url: "https://naddhyas.org/",
  },
  {
    quote:
      "Our business website and digital catalog look premium. The team understood our fisheries brand perfectly.",
    author: "Varad Vinayak Fisheries",
    role: "Seafood & Fisheries · Maharashtra",
    accent: "blue",
    url: "https://varadvinayakfisheries.in/",
  },
  {
    quote:
      "They streamlined our operations with a custom ERP solution — reliable hosting and excellent ongoing support.",
    author: "YCIS Data Center",
    role: "Enterprise Hosting & ERP · Satara",
    accent: "violet",
    url: "https://ycisdatacenter.com/",
  },
  {
    quote:
      "Beautiful e-commerce design and dependable infrastructure. Our customers love the new online experience.",
    author: "Sakhi Products",
    role: "Consumer Products · E-Commerce",
    accent: "pink",
    url: "https://saakhi.in/",
  },
]

export const valuedClients = [
  {
    name: "Naddyas Music Class",
    shortName: "Naddyas",
    description: "Nurturing young talent through quality music education.",
    logo: "/partners/naddhyas.png?v=2",
    accent: "emerald",
    icon: "music",
    url: "https://naddhyas.org/",
  },
  {
    name: "Varad Vinayak Fisheries",
    shortName: "Varad Vinayak",
    description: "Premium quality seafood & fisheries products.",
    logo: "/partners/varadvinayak.png?v=2",
    accent: "blue",
    icon: "fish",
    url: "https://varadvinayakfisheries.in/",
  },
  {
    name: "ERP Systems · YCIS Data Center",
    shortName: "YCIS",
    description: "Smart enterprise solutions to streamline your business.",
    logo: "/partners/ycis.png?v=2",
    accent: "violet",
    icon: "cog",
    url: "https://ycisdatacenter.com/",
  },
  {
    name: "Sakhi Products",
    shortName: "Sakhi",
    description: "Premium quality products for a better everyday living.",
    logo: "/partners/saakhi.png?v=2",
    accent: "pink",
    icon: "bag",
    url: "https://saakhi.in/",
  },
]

export const clientValueProps = [
  { label: "Innovative Solutions", icon: "lightbulb" },
  { label: "Reliable & Trusted", icon: "shield" },
  { label: "Results Driven", icon: "chart" },
  { label: "Client Focused", icon: "users" },
  { label: "Committed to Excellence", icon: "handshake" },
] as const

export const faqItems = [
  {
    question: "Do you provide both hosting and software development?",
    answer:
      "Yes. CloudQuantix offers data center hosting (VPS, web hosting, email, databases) and full software development services including websites, mobile apps, desktop apps, and ERP systems.",
  },
  {
    question: "Can you host applications you develop for us?",
    answer:
      "Absolutely. We deploy on our own infrastructure with monitoring, SSL, backups, and production support.",
  },
  {
    question: "What technologies do you use for web development?",
    answer:
      "We primarily use React.js, Next.js, Node.js, Tailwind CSS, and integrate with MySQL, MongoDB, Docker, and Linux-based servers.",
  },
  {
    question: "Do you build Android and desktop applications?",
    answer:
      "Yes. We develop Android applications and cross-platform desktop software tailored to your business workflows.",
  },
]
