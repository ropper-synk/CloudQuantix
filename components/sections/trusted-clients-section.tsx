"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpRight,
  BarChart3,
  ExternalLink,
  Facebook,
  Fish,
  Handshake,
  Instagram,
  Lightbulb,
  Linkedin,
  Music2,
  Phone,
  Quote,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react"
import { testimonials, valuedClients, clientValueProps } from "@/lib/site-content"
import { cn } from "@/lib/utils"

type SectionVariant = "light" | "enhanced"

const accentStyles: Record<
  string,
  { ring: string; text: string; bg: string; iconBg: string; border: string; glow: string }
> = {
  emerald: {
    ring: "ring-emerald-100",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-600",
    border: "border-emerald-200/60",
    glow: "hover:shadow-emerald-500/20",
  },
  blue: {
    ring: "ring-blue-100",
    text: "text-blue-700",
    bg: "bg-blue-50",
    iconBg: "bg-blue-600",
    border: "border-blue-200/60",
    glow: "hover:shadow-blue-500/20",
  },
  violet: {
    ring: "ring-violet-100",
    text: "text-violet-700",
    bg: "bg-violet-50",
    iconBg: "bg-violet-600",
    border: "border-violet-200/60",
    glow: "hover:shadow-violet-500/20",
  },
  pink: {
    ring: "ring-pink-100",
    text: "text-pink-700",
    bg: "bg-pink-50",
    iconBg: "bg-pink-600",
    border: "border-pink-200/60",
    glow: "hover:shadow-pink-500/20",
  },
}

const enhancedAccent: Record<string, { text: string; iconBg: string; border: string; glow: string }> = {
  emerald: {
    text: "text-emerald-400",
    iconBg: "bg-emerald-500",
    border: "border-emerald-500/30",
    glow: "hover:shadow-emerald-500/25 hover:border-emerald-400/50",
  },
  blue: {
    text: "text-blue-400",
    iconBg: "bg-blue-500",
    border: "border-blue-500/30",
    glow: "hover:shadow-blue-500/25 hover:border-blue-400/50",
  },
  violet: {
    text: "text-violet-400",
    iconBg: "bg-violet-500",
    border: "border-violet-500/30",
    glow: "hover:shadow-violet-500/25 hover:border-violet-400/50",
  },
  pink: {
    text: "text-pink-400",
    iconBg: "bg-pink-500",
    border: "border-pink-500/30",
    glow: "hover:shadow-pink-500/25 hover:border-pink-400/50",
  },
}

function ClientIcon({ type, className }: { type: string; className?: string }) {
  const props = { className: cn("h-5 w-5 text-white", className) }
  switch (type) {
    case "music":
      return <Music2 {...props} />
    case "fish":
      return <Fish {...props} />
    case "cog":
      return <Settings {...props} />
    case "bag":
      return <ShoppingBag {...props} />
    default:
      return <Settings {...props} />
  }
}

function ValuePropIcon({ type }: { type: string }) {
  const cls = "h-6 w-6 text-white"
  switch (type) {
    case "lightbulb":
      return <Lightbulb className={cls} />
    case "shield":
      return <ShieldCheck className={cls} />
    case "chart":
      return <BarChart3 className={cls} />
    case "users":
      return <Users className={cls} />
    case "handshake":
      return <Handshake className={cls} />
    default:
      return <Lightbulb className={cls} />
  }
}

function SectionDivider({
  label,
  enhanced,
}: {
  label: string
  enhanced?: boolean
}) {
  return (
    <div className="relative flex items-center justify-center my-10 md:my-14">
      <div
        className={cn(
          "absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent to-transparent",
          enhanced ? "via-cyan-500/30" : "via-blue-200"
        )}
      />
      <span
        className={cn(
          "relative z-10 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] shadow-lg",
          enhanced
            ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white"
            : "bg-[#0f2d5c] text-white"
        )}
      >
        {label}
      </span>
    </div>
  )
}

function ClientLogo({
  name,
  logo,
  accent,
  enhanced,
}: {
  name: string
  logo: string
  accent: string
  enhanced?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const styles = enhanced
    ? enhancedAccent[accent] ?? enhancedAccent.blue
    : accentStyles[accent] ?? accentStyles.blue

  return (
    <div
      className={cn(
        "relative mx-auto mb-4 flex h-28 w-full max-w-[200px] items-center justify-center rounded-2xl border bg-white p-3 shadow-sm transition-transform duration-300 group-hover:scale-105",
        !enhanced && "ring-4",
        !enhanced && (accentStyles[accent]?.ring ?? accentStyles.blue.ring),
        enhanced && "border-white/10 bg-white/95"
      )}
    >
      {failed ? (
        <span className={cn("text-2xl font-bold", styles.text)}>{name.charAt(0)}</span>
      ) : (
        <Image
          src={logo}
          alt={`${name} logo`}
          width={200}
          height={120}
          className="max-h-24 w-full object-contain"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

function ClientCard({
  client,
  enhanced,
  idx,
}: {
  client: (typeof valuedClients)[number]
  enhanced?: boolean
  idx: number
}) {
  const light = accentStyles[client.accent] ?? accentStyles.blue
  const dark = enhancedAccent[client.accent] ?? enhancedAccent.blue
  const styles = enhanced ? dark : light

  return (
    <a
      href={client.url}
      target="_blank"
      rel="noopener noreferrer"
      data-scroll-animate
      className={cn(
        "group relative flex flex-col rounded-2xl p-6 text-center shadow-lg transition-all duration-300 scroll-animate-fade-up focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        enhanced
          ? cn(
              "border bg-slate-900/80 backdrop-blur-md hover:-translate-y-2 hover:shadow-2xl",
              styles.border,
              styles.glow
            )
          : cn(
              "border border-blue-100/60 bg-white hover:-translate-y-2 hover:shadow-xl",
              light.glow
            )
      )}
      style={{ transitionDelay: `${idx * 0.06}s` }}
      aria-label={`Visit ${client.name} website`}
    >
      <span
        className={cn(
          "absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:opacity-100",
          enhanced ? "bg-cyan-500/20 text-cyan-300" : "bg-blue-100 text-blue-600"
        )}
      >
        <ExternalLink className="h-4 w-4" />
      </span>

      <ClientLogo
        name={client.shortName}
        logo={client.logo}
        accent={client.accent}
        enhanced={enhanced}
      />
      <h3 className={cn("text-lg font-bold leading-snug", styles.text)}>{client.name}</h3>
      <p
        className={cn(
          "mt-3 flex-1 text-sm leading-relaxed",
          enhanced ? "text-slate-400" : "text-slate-600"
        )}
      >
        {client.description}
      </p>
      <div className="mt-6 flex flex-col items-center gap-3">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full shadow-md",
            styles.iconBg
          )}
        >
          <ClientIcon type={client.icon} />
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide opacity-0 transition-opacity duration-300 group-hover:opacity-100",
            styles.text
          )}
        >
          Visit Website
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  )
}

interface TrustedClientsSectionProps {
  variant?: SectionVariant
  showFullSection?: boolean
}

export function TrustedClientsSection({
  variant = "light",
  showFullSection = true,
}: TrustedClientsSectionProps) {
  const enhanced = variant === "enhanced"

  return (
    <section
      id="clients"
      data-scroll-animate
      className={cn(
        "relative overflow-hidden py-16 md:py-24 scroll-animate-fade-up",
        enhanced
          ? "bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
          : "bg-white"
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {enhanced ? (
          <>
            <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent" />
          </>
        ) : (
          <>
            <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />
            <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />
          </>
        )}
      </div>

      <div className="container relative z-10 px-4">
        {showFullSection && (
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 flex items-center justify-center gap-4">
              <span
                className={cn(
                  "h-px w-16 md:w-24 bg-gradient-to-r from-transparent",
                  enhanced ? "to-cyan-500/50" : "to-blue-300"
                )}
              />
              <span
                className={cn(
                  "text-xs font-semibold uppercase tracking-[0.25em]",
                  enhanced ? "text-cyan-400" : "text-[#1e4a8a]"
                )}
              >
                Proud to Work With
              </span>
              <span
                className={cn(
                  "h-px w-16 md:w-24 bg-gradient-to-l from-transparent",
                  enhanced ? "to-cyan-500/50" : "to-blue-300"
                )}
              />
            </div>
            <h2
              className={cn(
                "text-3xl font-extrabold uppercase tracking-tight md:text-5xl",
                enhanced ? "text-white" : "text-[#0f2d5c]"
              )}
            >
              Trusted Clients
            </h2>
            <p
              className={cn(
                "mt-3 text-2xl md:text-3xl",
                enhanced ? "text-cyan-400" : "text-[#2563eb]"
              )}
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Building Success Together!
            </p>
            <p
              className={cn(
                "mx-auto mt-4 max-w-2xl text-sm leading-relaxed md:text-base",
                enhanced ? "text-slate-400" : "text-[#3b6ea8]"
              )}
            >
              Delivering Quality Solutions, Creative Designs &amp; Digital Experiences that Drive
              Growth. Click any client to explore their live website.
            </p>
            {enhanced && (
              <Link
                href="/#clients"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/20"
              >
                View on Homepage
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        )}

        {!enhanced && showFullSection && (
          <>
            <SectionDivider label="What Clients Say" />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((t, idx) => {
                const styles = accentStyles[t.accent ?? "blue"] ?? accentStyles.blue
                const cardClass = cn(
                  "relative flex flex-col rounded-2xl border p-6 shadow-md scroll-animate-fade-up",
                  styles.bg,
                  styles.border,
                  t.url &&
                    "group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                )
                const inner = (
                  <>
                    <Quote className={cn("mb-3 h-8 w-8 opacity-40", styles.text)} />
                    <p className="flex-1 text-sm leading-relaxed text-slate-700 italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-5 border-t border-blue-100/80 pt-4">
                      <p className={cn("font-bold text-sm", styles.text)}>{t.author}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{t.role}</p>
                      {t.url && (
                        <span
                          className={cn(
                            "mt-2 inline-flex items-center gap-1 text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100",
                            styles.text
                          )}
                        >
                          Visit site <ExternalLink className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                  </>
                )

                return t.url ? (
                  <a
                    key={idx}
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-scroll-animate
                    className={cardClass}
                    style={{ transitionDelay: `${idx * 0.06}s` }}
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={idx}
                    data-scroll-animate
                    className={cardClass}
                    style={{ transitionDelay: `${idx * 0.06}s` }}
                  >
                    {inner}
                  </div>
                )
              })}
            </div>
          </>
        )}

        <SectionDivider label="Our Valued Clients" enhanced={enhanced} />

        {enhanced && (
          <p className="-mt-6 mb-8 text-center text-sm text-slate-400 max-w-xl mx-auto">
            Real projects we built and host — tap a card to open the live site in a new tab.
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valuedClients.map((client, idx) => (
            <ClientCard key={client.name} client={client} enhanced={enhanced} idx={idx} />
          ))}
        </div>

        {showFullSection && !enhanced && (
          <>
            <div className="mt-10 rounded-2xl bg-[#0f2d5c] px-4 py-8 shadow-xl md:mt-14 md:px-8">
              <div className="grid grid-cols-2 gap-6 md:grid-cols-5 md:gap-4">
                {clientValueProps.map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                      <ValuePropIcon type={item.icon} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white md:text-xs">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-blue-100 pt-8 md:flex-row md:gap-4">
              <Link
                href="/contact"
                className="flex items-center gap-3 text-[#1e4a8a] transition-colors hover:text-[#0f2d5c]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-md">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold md:text-base">
                  Let&apos;s build something great together!
                </span>
              </Link>

              <p className="text-center text-sm font-extrabold uppercase tracking-widest text-[#0f2d5c] md:text-base">
                <span className="hidden text-blue-300 md:inline">| </span>
                Your Growth Is Our Mission
                <span className="hidden text-blue-300 md:inline"> |</span>
              </p>

              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
                <span className="text-xs text-slate-500 md:text-sm">Follow us for more updates</span>
              </div>
            </div>
          </>
        )}

        {enhanced && (
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {clientValueProps.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center backdrop-blur-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-600/30">
                  <ValuePropIcon type={item.icon} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
