"use client"

import { SectionHeading } from "@/components/section-heading"
import { techStack } from "@/lib/site-content"
import { Cpu } from "lucide-react"

export function TechStackSection() {
  return (
    <section
      id="technologies"
      data-scroll-animate
      className="relative py-20 md:py-24 overflow-hidden scroll-animate-fade-up bg-white"
    >
      <div className="container px-4 relative z-10">
        <SectionHeading
          badge="Tech Stack"
          title="Technologies We Use"
          description="Modern tools for web, mobile, ERP backends, and cloud deployment."
          icon={Cpu}
        />

        <div className="flex flex-wrap justify-center gap-4 md:gap-5 max-w-6xl mx-auto">
          {techStack.map((tech, idx) => (
            <div
              key={tech.name}
              data-scroll-animate
              className="group flex flex-col items-center justify-center w-[108px] md:w-[124px] min-h-[108px] rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition-all duration-300 hover:-translate-y-1 scroll-animate-fade-up p-4"
              style={{ transitionDelay: `${idx * 0.03}s` }}
            >
              <div
                className="relative w-11 h-11 md:w-14 md:h-14 mb-3 flex items-center justify-center rounded-xl"
                style={{ background: `${tech.color}15` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tech.logo}
                  alt={`${tech.name} logo`}
                  width={40}
                  height={40}
                  className="w-8 h-8 md:w-10 md:h-10 object-contain"
                  loading="lazy"
                />
              </div>
              <span className="text-[11px] md:text-xs font-semibold text-slate-600 group-hover:text-blue-700 transition-colors text-center">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
