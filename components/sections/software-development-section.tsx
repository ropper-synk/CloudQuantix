"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import { softwareServices } from "@/lib/site-content"
import { Code2, ArrowRight, Users } from "lucide-react"

export function SoftwareDevelopmentSection() {
  return (
    <section
      id="development"
      data-scroll-animate
      className="relative py-20 md:py-28 overflow-hidden scroll-animate-fade-up bg-slate-950"
    >
      <div className="absolute inset-0 bg-gradient-mesh opacity-60 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px]" />

      <div className="container relative z-10 px-4">
        <SectionHeading
          badge="Software Services"
          title="Website & Software Development"
          description="Complete digital solutions — from responsive websites to Android apps, desktop software, ERP systems, and AI-powered automation."
          icon={Code2}
          dark
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {softwareServices.map((service, idx) => (
            <div
              key={service.title}
              data-scroll-animate
              className="group premium-card-dark glass-dark rounded-2xl p-6 border border-white/10 hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] scroll-animate-fade-up neon-card"
              style={{ transitionDelay: `${idx * 0.05}s` }}
            >
              <div
                className={`icon-box mb-5 bg-gradient-to-br ${service.gradient} group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">{service.description}</p>
              <Link href={service.href}>
                <Button
                  size="sm"
                  className="w-full bg-white/10 hover:bg-cyan-500/20 text-white border border-white/20 hover:border-cyan-400/50 group/btn"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
          <Link href="/development">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 px-8"
            >
              Explore All Development Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/#clients">
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/10 hover:text-cyan-200 bg-transparent px-8"
            >
              <Users className="mr-2 h-5 w-5" />
              Trusted Clients
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
