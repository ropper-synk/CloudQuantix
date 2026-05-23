"use client"

import { SectionHeading } from "@/components/section-heading"
import { testimonials } from "@/lib/site-content"
import { Quote } from "lucide-react"

export function TestimonialsSection() {
  return (
    <section
      data-scroll-animate
      className="relative py-20 md:py-24 bg-slate-950 scroll-animate-fade-up"
    >
      <div className="container px-4">
        <SectionHeading
          badge="Testimonials"
          title="What Clients Say"
          description="Trusted by businesses and institutions for hosting and software development."
          icon={Quote}
          dark
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              data-scroll-animate
              className="glass-dark rounded-2xl p-8 border border-white/10 relative scroll-animate-fade-up"
              style={{ transitionDelay: `${idx * 0.08}s` }}
            >
              <Quote className="h-8 w-8 text-cyan-500/40 mb-4" />
              <p className="text-slate-300 leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="font-semibold text-white">{t.author}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
