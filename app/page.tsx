"use client"

import { useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HomeHeroSlider } from "@/components/sections/home-hero-slider"
import { ServicesShowcaseSection } from "@/components/sections/services-showcase-section"
import { HomeAboutSection } from "@/components/sections/home-about-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { PartnersSection } from "@/components/sections/partners-section"
import { DevelopersSection } from "@/components/sections/developers-section"

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in-view")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    )

    const sections = document.querySelectorAll("[data-scroll-animate]")
    sections.forEach((section) => observer.observe(section))
    return () => sections.forEach((section) => observer.unobserve(section))
  }, [])

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1 -mt-16 md:-mt-20">
        <HomeHeroSlider />
        <ServicesShowcaseSection />
        <HomeAboutSection />
        <ProjectsSection />
        <PartnersSection />
        <DevelopersSection />
      </main>
      <Footer />
    </div>
  )
}
