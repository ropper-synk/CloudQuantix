"use client"

import Link from "next/link"
import { Server, Code2, ArrowRight } from "lucide-react"

export function DualOfferingBanner() {
  return (
    <section
      data-scroll-animate
      className="relative py-12 md:py-16 bg-slate-950 border-b border-white/5 scroll-animate-fade-up"
    >
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/packages"
            className="group glass-dark rounded-2xl p-8 border border-white/10 hover:border-blue-400/40 transition-all duration-300 hover:-translate-y-1 flex items-start gap-5"
          >
            <div className="icon-box-blue shrink-0 group-hover:scale-110 transition-transform">
              <Server className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Hosting & Infrastructure</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                VPS, web hosting, domains, databases, and 24/7 production monitoring.
              </p>
              <span className="text-cyan-400 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                View packages <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <Link
            href="/development"
            className="group glass-dark rounded-2xl p-8 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 hover:-translate-y-1 flex items-start gap-5"
          >
            <div className="icon-box bg-gradient-to-br from-cyan-500 to-blue-600 shrink-0 group-hover:scale-110 transition-transform">
              <Code2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Software Development</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                Websites, Android & desktop apps, ERP, e-commerce, and AI solutions.
              </p>
              <span className="text-cyan-400 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Explore services <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
