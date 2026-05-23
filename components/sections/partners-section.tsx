"use client"

import { useState } from "react"
import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"
import { partners } from "@/lib/site-content"
import { Handshake, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

const accentStyles: Record<
  string,
  { border: string; glow: string; text: string; gradient: string; logoBg: string }
> = {
  blue: {
    border: "group-hover:border-blue-400/50",
    glow: "group-hover:shadow-blue-500/30",
    text: "group-hover:text-blue-700",
    gradient: "from-blue-500/20 via-transparent to-indigo-500/10",
    logoBg: "bg-slate-50",
  },
  amber: {
    border: "group-hover:border-amber-400/50",
    glow: "group-hover:shadow-amber-500/30",
    text: "group-hover:text-amber-700",
    gradient: "from-amber-500/20 via-transparent to-orange-500/10",
    logoBg: "bg-white",
  },
  pink: {
    border: "group-hover:border-pink-400/50",
    glow: "group-hover:shadow-pink-500/30",
    text: "group-hover:text-pink-700",
    gradient: "from-pink-500/20 via-transparent to-rose-500/10",
    logoBg: "bg-white",
  },
  violet: {
    border: "group-hover:border-violet-400/50",
    glow: "group-hover:shadow-violet-500/30",
    text: "group-hover:text-violet-700",
    gradient: "from-violet-500/20 via-transparent to-purple-500/10",
    logoBg: "bg-white",
  },
}

export function PartnersSection() {
  return (
    <section
      id="partners"
      data-scroll-animate
      className="relative py-20 md:py-28 overflow-hidden scroll-animate-fade-up bg-white"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-100/40 via-indigo-100/30 to-violet-100/40 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 px-4">
        <SectionHeading
          badge="Collaborations"
          title="Our Partners"
          description="Proud to collaborate with leading organizations across education, fisheries, retail, and technology."
          icon={Handshake}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {partners.map((partner) => (
            <PartnerCard key={partner.name} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PartnerCard({ partner }: { partner: (typeof partners)[number] }) {
  const [imgFailed, setImgFailed] = useState(false)
  const styles = accentStyles[partner.accent] ?? accentStyles.blue

  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex h-full min-h-[300px] flex-col",
        "rounded-2xl overflow-hidden",
        "bg-white border border-slate-200/80",
        "shadow-md transition-all duration-300",
        "hover:-translate-y-2 hover:shadow-xl",
        "premium-card-border",
        styles.border,
        styles.glow
      )}
      aria-label={`Visit ${partner.name}`}
    >
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
          styles.gradient
        )}
      />

      <div
        className={cn(
          "relative flex flex-1 items-center justify-center p-6 md:p-8 min-h-[180px]",
          styles.logoBg
        )}
      >
        {!imgFailed ? (
          <Image
            src={partner.logo}
            alt={`${partner.name} logo`}
            width={240}
            height={160}
            unoptimized
            className="max-h-[150px] max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="text-4xl font-bold text-blue-600">{partner.shortName.charAt(0)}</span>
        )}
      </div>

      <div className="relative w-full text-center px-5 pb-6 pt-4 border-t border-slate-100 bg-white">
        <h3
          className={cn(
            "text-sm md:text-base font-bold text-slate-800 leading-snug transition-colors",
            styles.text
          )}
        >
          {partner.name}
        </h3>
        {partner.description && (
          <p className="mt-2 text-xs text-slate-500 leading-relaxed line-clamp-2">{partner.description}</p>
        )}
        <span className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-blue-600 opacity-70 group-hover:opacity-100 transition-opacity">
          Visit website
          <ExternalLink className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  )
}
