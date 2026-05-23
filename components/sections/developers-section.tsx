"use client"

import Link from "next/link"
import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"
import { RotatingTagline } from "@/components/sections/rotating-tagline"
import { developers } from "@/lib/site-content"
import { Users, Github, Linkedin, Mail } from "lucide-react"

export function DevelopersSection() {
  return (
    <section
      id="developers"
      data-scroll-animate
      className="relative py-20 md:py-28 overflow-hidden scroll-animate-fade-up bg-slate-50"
    >
      <div className="container relative z-10 px-4">
        <div className="text-center mb-6">
          <RotatingTagline light />
        </div>
        <SectionHeading
          badge="Our Team"
          title="Our Developers"
          description="Engineers building websites, mobile apps, ERP systems, and cloud-connected software for our clients."
          icon={Users}
        />

        <div className="flex flex-col gap-8 max-w-5xl mx-auto">
          {developers.map((dev, idx) => (
            <div
              key={dev.name}
              data-scroll-animate
              className="group grid grid-cols-1 md:grid-cols-[1fr_minmax(280px,360px)] gap-0 md:gap-8 rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 scroll-animate-fade-up"
              style={{ transitionDelay: `${idx * 0.12}s` }}
            >
              <div className="p-6 md:p-8 flex flex-col justify-center order-2 md:order-1">
                <h3 className="text-2xl font-bold text-slate-900">{dev.name}</h3>
                <p className="text-blue-600 text-sm font-semibold mt-1">{dev.role}</p>
                <p className="text-slate-500 text-sm mt-0.5">{dev.experience} experience</p>
                <p className="text-slate-600 text-sm mt-4 leading-relaxed">{dev.bio}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {dev.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-5">
                  {dev.github !== "#" && (
                    <Link
                      href={dev.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-100 hover:text-blue-700 transition-all"
                      aria-label={`${dev.name} GitHub`}
                    >
                      <Github className="h-5 w-5" />
                    </Link>
                  )}
                  {dev.linkedin !== "#" && (
                    <Link
                      href={dev.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-100 hover:text-blue-700 transition-all"
                      aria-label={`${dev.name} LinkedIn`}
                    >
                      <Linkedin className="h-5 w-5" />
                    </Link>
                  )}
                  <Link
                    href={`mailto:${dev.email}`}
                    className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-100 hover:text-blue-700 transition-all"
                    aria-label={`Email ${dev.name}`}
                  >
                    <Mail className="h-5 w-5" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full aspect-[4/5] md:aspect-auto md:min-h-[320px] overflow-hidden order-1 md:order-2">
                <Image
                  src={dev.image}
                  alt={dev.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 360px"
                  priority={idx === 0}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
