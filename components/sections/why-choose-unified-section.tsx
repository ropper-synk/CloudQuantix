"use client"

import { SectionHeading } from "@/components/section-heading"
import { whyChooseUsItems } from "@/lib/site-content"
import { Sparkles } from "lucide-react"

export function WhyChooseUnifiedSection() {
  return (
    <section
      id="why-choose-us"
      data-scroll-animate
      className="relative py-20 md:py-28 overflow-hidden scroll-animate-fade-up bg-gradient-to-b from-slate-900 to-slate-950"
    >
      <div className="absolute inset-0 bg-gradient-mesh opacity-40 pointer-events-none" />
      <div className="container px-4 relative z-10">
        <SectionHeading
          badge="Why CloudQuantix"
          title="Why Choose Us"
          description="One partner for hosting infrastructure and custom software — built for startups, enterprises, and institutions."
          icon={Sparkles}
          dark
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUsItems.map((item, idx) => (
            <div
              key={item.title}
              data-scroll-animate
              className="premium-card-dark glass-dark rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-300 hover:-translate-y-1 scroll-animate-fade-up text-center md:text-left"
              style={{ transitionDelay: `${idx * 0.06}s` }}
            >
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold mx-auto md:mx-0 mb-4">
                {idx + 1}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
