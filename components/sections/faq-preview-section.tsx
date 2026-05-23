"use client"

import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqItems } from "@/lib/site-content"
import { HelpCircle, ArrowRight } from "lucide-react"

export function FaqPreviewSection() {
  return (
    <section
      id="faq"
      data-scroll-animate
      className="relative py-20 md:py-24 bg-slate-50 scroll-animate-fade-up"
    >
      <div className="container px-4 max-w-3xl">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          description="Quick answers about our software development and supporting hosting services."
          icon={HelpCircle}
        />

        <Accordion type="single" collapsible className="space-y-3">
          {faqItems.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-white border border-slate-200/80 rounded-xl px-4 data-[state=open]:border-blue-300 shadow-sm"
            >
              <AccordionTrigger className="text-left text-slate-900 hover:text-blue-700 hover:no-underline py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 pb-4 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-8">
          <Link href="/faq">
            <Button variant="outline" className="rounded-full border-slate-300">
              View All FAQs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
