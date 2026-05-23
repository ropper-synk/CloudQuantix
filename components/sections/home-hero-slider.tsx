"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { heroSlides } from "@/lib/site-content"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function HomeHeroSlider() {
  const [index, setIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const next = useCallback(() => {
    setIsAnimating(true)
    setIndex((i) => (i + 1) % heroSlides.length)
    setTimeout(() => setIsAnimating(false), 600)
  }, [])

  const prev = useCallback(() => {
    setIsAnimating(true)
    setIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length)
    setTimeout(() => setIsAnimating(false), 600)
  }, [])

  useEffect(() => {
    const t = setInterval(next, 5500)
    return () => clearInterval(t)
  }, [next])

  const slide = heroSlides[index]

  return (
    <section
      id="home"
      className="relative w-full min-h-[85vh] md:min-h-[92vh] overflow-hidden bg-slate-100"
    >
      {heroSlides.map((s, i) => (
        <div
          key={s.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-in-out",
            i === index ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
          )}
        >
          <Image
            src={s.image}
            alt=""
            fill
            className="object-cover scale-105"
            priority={i === 0}
            sizes="100vw"
          />
          <div className={cn("absolute inset-0 bg-gradient-to-r opacity-90", s.gradient)} />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      ))}

      <div className="relative z-10 container flex min-h-[85vh] md:min-h-[92vh] flex-col justify-center px-4 py-16 md:py-20">
        <div
          className={cn(
            "max-w-3xl transition-all duration-500",
            isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          )}
        >
          <span className="inline-block mb-4 rounded-full bg-white/20 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white border border-white/30">
            CloudQuantix · Software & Digital Solutions
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-sm">
            {slide.title}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90 max-w-xl leading-relaxed">
            {slide.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/#services">
              <Button
                size="lg"
                className="rounded-full bg-white text-slate-900 hover:bg-slate-100 shadow-lg font-semibold"
              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/#contact">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/60 text-white hover:bg-white/10 bg-white/5 backdrop-blur-sm"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/60"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border border-white/20"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  )
}
