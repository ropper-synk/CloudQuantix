"use client"

import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import {
  Server,
  GitBranch,
  Shield,
  Workflow,
  ArrowRight,
  Activity,
  Lock,
  Rocket,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface FeatureBlock {
  id: string
  title: string
  description: string
  icon: LucideIcon
  items: string[]
  gradient: string
}

const blocks: FeatureBlock[] = [
  {
    id: "hosting-infrastructure",
    title: "Hosting Infrastructure",
    description:
      "Enterprise-grade data center in Satara with redundant systems, monitoring, and scalable resources.",
    icon: Server,
    items: ["VPS & dedicated resources", "Web & database hosting", "Domain & email services", "24/7 uptime monitoring"],
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "deployment-pipeline",
    title: "Deployment Pipeline",
    description:
      "Structured CI/CD workflows from staging to production with rollback and health checks.",
    icon: GitBranch,
    items: ["Automated deployments", "Docker containerization", "Environment isolation", "Release versioning"],
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: "security-performance",
    title: "Security & Performance",
    description:
      "SSL, firewalls, backups, and performance tuning for production workloads.",
    icon: Shield,
    items: ["SSL & DDoS protection", "Automated backups", "Access control", "CDN-ready architecture"],
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "client-workflow",
    title: "Client Workflow",
    description:
      "A clear path from requirements to launch — with hosting and development aligned.",
    icon: Workflow,
    items: ["Discovery & planning", "Design & development", "Testing & deployment", "Ongoing support"],
    gradient: "from-violet-500 to-purple-600",
  },
]

export function PlatformFeaturesSection() {
  return (
    <section
      data-scroll-animate
      className="relative py-20 md:py-28 bg-slate-950 scroll-animate-fade-up"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/30 to-transparent pointer-events-none" />
      <div className="container px-4 relative z-10">
        <SectionHeading
          badge="Infrastructure"
          title="Hosting, Deployment & Operations"
          description="Production-ready infrastructure and processes that power your websites and software."
          icon={Activity}
          dark
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blocks.map((block, idx) => (
            <div
              key={block.id}
              id={block.id}
              data-scroll-animate
              className="glass-dark rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 scroll-animate-fade-up group"
              style={{ transitionDelay: `${idx * 0.08}s` }}
            >
              <div className={`icon-box mb-5 bg-gradient-to-br ${block.gradient}`}>
                <block.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{block.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{block.description}</p>
              <ul className="space-y-2">
                {block.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                    <Rocket className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/packages">
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <Lock className="mr-2 h-4 w-4" />
              View Hosting Packages
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
              Contact Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
