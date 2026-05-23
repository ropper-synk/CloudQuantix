"use client"

import { useRef, useEffect } from "react"
import { SectionHeading } from "@/components/section-heading"
import { serviceCards } from "@/lib/site-content"
import { Layers } from "lucide-react"
import { cn } from "@/lib/utils"

const accentMap: Record<string, string> = {
  blue: "from-blue-500 to-cyan-500",
  emerald: "from-emerald-500 to-teal-500",
  violet: "from-violet-500 to-purple-500",
  indigo: "from-indigo-500 to-blue-600",
  slate: "from-slate-500 to-slate-600",
  sky: "from-sky-500 to-blue-500",
  pink: "from-pink-500 to-rose-500",
}

export function ServicesShowcaseSection() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    let raf: number
    let pos = 0
    const step = () => {
      pos += 0.6
      if (pos >= track.scrollWidth / 2) pos = 0
      track.scrollLeft = pos
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    const pause = () => cancelAnimationFrame(raf)
    const resume = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(step)
    }
    track.addEventListener("mouseenter", pause)
    track.addEventListener("mouseleave", resume)
    return () => {
      cancelAnimationFrame(raf)
      track.removeEventListener("mouseenter", pause)
      track.removeEventListener("mouseleave", resume)
    }
  }, [])

  const cards = [...serviceCards, ...serviceCards]

  return (
    <section
      id="services"
      data-scroll-animate
      className="pt-6 pb-12 md:pt-8 md:pb-16 bg-gradient-to-b from-slate-50 to-white scroll-animate-fade-up overflow-hidden"
    >
      <div className="container px-4 mb-8">
        <SectionHeading
          title="Our Services"
          icon={Layers}
          className="mb-0 [&>div]:mb-3 [&_h2]:text-2xl md:[&_h2]:text-3xl"
        />
        <p className="text-center text-sm text-slate-500 mt-4 md:hidden">
          Swipe left or right to explore services
        </p>
      </div>

      <div
        ref={trackRef}
        className={cn(
          "flex gap-5 overflow-x-auto pb-4 px-4 md:px-8 scrollbar-hide services-marquee-track",
          "touch-pan-x overscroll-x-contain"
        )}
        style={{ scrollBehavior: "auto" }}
        aria-label="Our services carousel"
      >
        {cards.map((card, idx) => (
          <article
            key={`${card.id}-${idx}`}
            className="flex-shrink-0 w-[280px] md:w-[320px] snap-start rounded-2xl border border-slate-200/80 bg-white/90 backdrop-blur-sm p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <span
              className={cn(
                "inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white mb-4 bg-gradient-to-r",
                accentMap[card.accent] ?? accentMap.blue
              )}
            >
              {card.tag}
            </span>
            <h3 className="text-lg font-bold text-slate-900">{card.title}</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
