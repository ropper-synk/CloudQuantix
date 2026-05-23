"use client"

import { useState } from "react"
import { SectionHeading } from "@/components/section-heading"
import { featureTabs, featurePanels } from "@/lib/site-content"
import { scrollToSection } from "@/lib/scroll-to"
import { ShowcaseProjects } from "@/components/showcase-projects"
import { Sparkles, Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function FeaturesTabsSection() {
  const [active, setActive] = useState(featureTabs[0].id)
  const panel = featurePanels.find((p) => p.id === active) ?? featurePanels[0]

  const selectTab = (id: string, sectionId: string) => {
    setActive(id)
    scrollToSection(sectionId)
  }

  return (
    <section
      id="features"
      data-scroll-animate
      className="py-20 md:py-28 bg-white scroll-animate-fade-up"
    >
      <div className="container px-4">
        <SectionHeading
          badge="Our Work"
          title="Features & Projects"
          description="Explore the types of solutions we deliver — from web platforms to mobile apps and enterprise systems."
          icon={Sparkles}
        />

        <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-slate-100/80 border border-slate-200/60 max-w-2xl mx-auto mb-10">
          {featureTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id, tab.sectionId)}
              className={cn(
                "flex-1 min-w-[120px] px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300",
                active === tab.id
                  ? "bg-white text-blue-700 shadow-md"
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          id={`feature-${active}`}
          className="scroll-mt-28 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-blue-50/30 p-8 md:p-12 shadow-lg shadow-slate-200/50 transition-all duration-500"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900">{panel.title}</h3>
          <p className="mt-4 text-slate-600 text-lg leading-relaxed max-w-3xl">{panel.description}</p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-3 max-w-xl">
            {panel.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-slate-700">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16">
          <ShowcaseProjects variant="light" />
        </div>
      </div>
    </section>
  )
}
