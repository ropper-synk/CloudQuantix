"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageSquare, ArrowRight } from "lucide-react"

export function ContactCtaSection() {
  return (
    <section
      id="contact"
      data-scroll-animate
      className="relative py-20 md:py-28 overflow-hidden scroll-animate-fade-up bg-gradient-to-br from-blue-50 via-white to-indigo-50"
    >
      <div className="container relative z-10 px-4 text-center">
        <MessageSquare className="h-12 w-12 text-blue-600 mx-auto mb-6" />
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
          Ready to Build Your{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Digital Product?
          </span>
        </h2>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
          Websites, Android apps, desktop software & ERP solutions — talk to our development team today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <Button
              size="lg"
              className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 shadow-lg shadow-blue-500/25"
            >
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/#services">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-slate-300 text-slate-700 hover:bg-slate-50 px-8"
            >
              View Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
