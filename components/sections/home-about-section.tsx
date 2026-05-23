"use client"

import { SectionHeading } from "@/components/section-heading"
import { Logo } from "@/components/logo"
import { Code2, Smartphone, Monitor } from "lucide-react"

export function HomeAboutSection() {
  return (
    <section
      id="about"
      data-scroll-animate
      className="py-20 md:py-28 bg-white scroll-animate-fade-up"
    >
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <SectionHeading
              badge="About Us"
              title="Building Digital Products That Grow Your Business"
              description="CloudQuantix is a Satara-based technology partner focused on website development, Android & desktop applications, ERP solutions, and custom software — with hosting available as a supporting service when you need it."
              align="left"
              icon={Code2}
            />
            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              {[
                { icon: Code2, label: "Web & Software" },
                { icon: Smartphone, label: "Android Apps" },
                { icon: Monitor, label: "Desktop & ERP" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 text-center shadow-sm hover:shadow-md hover:border-blue-200/60 transition-all"
                >
                  <item.icon className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-slate-700">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-blue-50/50 p-12 shadow-xl shadow-blue-500/5">
              <Logo size="xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
