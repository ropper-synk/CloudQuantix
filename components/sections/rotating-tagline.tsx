"use client"

import { useEffect, useState } from "react"
import { rotatingTaglines } from "@/lib/site-content"

export function RotatingTagline({ light = false }: { light?: boolean }) {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex((i) => (i + 1) % rotatingTaglines.length)
        setVisible(true)
      }, 400)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return (
    <p
      className={`text-lg md:text-xl font-medium transition-all duration-400 min-h-[2rem] ${
        light ? "text-blue-600" : "text-cyan-300/90"
      } ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      {rotatingTaglines[index]}
    </p>
  )
}
