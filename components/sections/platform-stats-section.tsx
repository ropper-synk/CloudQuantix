"use client"

import { AnimatedCounter } from "@/components/sections/animated-counter"
import { platformStats } from "@/lib/site-content"
import { BarChart3 } from "lucide-react"

export function PlatformStatsSection() {
  return (
    <section
      data-scroll-animate
      className="relative py-14 md:py-16 bg-white border-y border-slate-100 scroll-animate-fade-up"
    >
      <div className="container px-4">
        <div className="flex items-center justify-center gap-2 mb-8 text-blue-600">
          <BarChart3 className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-widest">By the Numbers</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {platformStats.map((stat, idx) => (
            <div
              key={stat.label}
              data-scroll-animate
              className="text-center rounded-2xl p-6 md:p-8 border border-slate-200/80 bg-slate-50/50 hover:shadow-lg hover:border-blue-200/60 transition-all duration-300 scroll-animate-fade-up"
              style={{ transitionDelay: `${idx * 0.08}s` }}
            >
              <p className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </p>
              <p className="text-slate-600 text-sm md:text-base mt-2 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
