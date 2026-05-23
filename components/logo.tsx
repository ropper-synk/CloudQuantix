"use client"

import Image from "next/image"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface LogoProps {
  width?: number
  height?: number
  className?: string
  alt?: string
  priority?: boolean
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "nav"
}

const sizeClasses = {
  xs: "h-6 w-auto max-w-[90px]",
  sm: "h-8 w-auto max-w-[130px]",
  md: "h-10 w-auto max-w-[170px]",
  lg: "h-14 w-auto max-w-[220px]",
  xl: "h-28 w-auto max-w-[360px] sm:h-32",
  nav: "h-14 w-auto max-w-[220px] sm:h-16 sm:max-w-[240px] md:h-18 md:max-w-[280px] lg:h-20 lg:max-w-[320px]",
}

export function Logo({
  width,
  height,
  className = "",
  alt = "CloudQuantix Logo",
  priority = false,
  size = "md",
}: LogoProps) {
  const [imgError, setImgError] = useState(false)

  if (imgError) {
    return (
      <div
        className={cn(
          "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg flex items-center justify-center font-bold",
          !width && sizeClasses[size],
          className
        )}
        style={width ? { width, height } : undefined}
      >
        CQ
      </div>
    )
  }

  return (
    <span className="inline-flex items-center shrink-0 bg-transparent">
      <Image
        src="/Logo.png"
        alt={alt}
        width={width ?? 320}
        height={height ?? 96}
        unoptimized
        className={cn(
          "object-contain bg-transparent rounded-full",
          !width && sizeClasses[size],
          className
        )}
        onError={() => setImgError(true)}
        priority={priority}
      />
    </span>
  )
}
