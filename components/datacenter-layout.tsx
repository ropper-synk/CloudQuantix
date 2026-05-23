"use client"

import React from "react"
import { Logo } from "@/components/logo"

interface DataCenterLayoutProps {
  title?: string
  subtitle?: string
  description?: string
  showLogo?: boolean
  variant?: "header" | "footer" | "sidebar" | "hero"
  className?: string
}

export function DataCenterLayout({
  title = "CloudQuantix",
  subtitle = "Satara",
  description = "Professional ERP & Data Center Services",
  showLogo = true,
  variant = "header",
  className = ""
}: DataCenterLayoutProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "header":
        return {
          container: "flex items-center space-x-3 py-2",
          logoSize: "sm" as const,
          title: "text-xl font-bold text-blue-900",
          subtitle: "text-sm text-gray-600 font-medium",
          description: "text-xs text-gray-500"
        }
      case "footer":
        return {
          container: "flex flex-col items-center space-y-2 py-4",
          logoSize: "lg" as const,
          title: "text-2xl font-bold text-blue-900",
          subtitle: "text-base text-gray-600 font-medium",
          description: "text-sm text-gray-500"
        }
      case "sidebar":
        return {
          container: "flex flex-col items-center space-y-3 py-6",
          logoSize: "md" as const,
          title: "text-lg font-bold text-blue-900 text-center",
          subtitle: "text-sm text-gray-600 font-medium text-center",
          description: "text-xs text-gray-500 text-center"
        }
      case "hero":
        return {
          container: "flex flex-col items-center space-y-4 py-8",
          logoSize: "xl" as const,
          title: "text-3xl font-bold text-blue-900",
          subtitle: "text-xl text-gray-600 font-medium",
          description: "text-base text-gray-500"
        }
      default:
        return {
          container: "flex items-center space-x-3",
          logoSize: "sm" as const,
          title: "text-xl font-bold text-blue-900",
          subtitle: "text-sm text-gray-600 font-medium",
          description: "text-xs text-gray-500"
        }
    }
  }

  const styles = getVariantStyles()

  return (
    <div className={`${styles.container} ${className}`}>
      {showLogo && <Logo size={styles.logoSize} priority />}

      <div className="flex flex-col space-y-1">
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </div>
  )
}

export function DataCenterPDFLayout({
  title = "CloudQuantix",
  subtitle = "Satara",
  address = "Satara, Maharashtra, India",
  contact = "Contact: +91-8668428513",
  email = "Email: info@cloudquantix.com",
  className = ""
}: {
  title?: string
  subtitle?: string
  address?: string
  contact?: string
  email?: string
  className?: string
}) {
  return (
    <div className={`bg-white border-b-2 border-blue-900 pb-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <Logo size="md" priority />
          <div>
            <h1 className="text-2xl font-bold text-blue-900 uppercase tracking-wide">{title}</h1>
            <p className="text-lg text-gray-700 font-semibold">{subtitle}</p>
          </div>
        </div>
        <div className="text-right text-sm text-gray-600">
          <p className="font-medium">{address}</p>
          <p>{contact}</p>
          <p>{email}</p>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 rounded-full"></div>
    </div>
  )
}

export function DataCenterCompactHeader({
  title = "CloudQuantix",
  subtitle = "Satara",
  className = ""
}: {
  title?: string
  subtitle?: string
  className?: string
}) {
  return (
    <div className={`bg-gray-50 border border-gray-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-center space-x-3">
        <Logo size="sm" />
        <div>
          <h2 className="text-lg font-bold text-blue-900">{title}</h2>
          <p className="text-sm text-gray-600 font-medium">{subtitle}</p>
        </div>
      </div>
    </div>
  )
}

export function DataCenterWatermark({
  opacity = 0.1,
  className = ""
}: {
  opacity?: number
  className?: string
}) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`} style={{ opacity }}>
      <div className="absolute inset-0 flex items-center justify-center">
        <Logo size="xl" className="max-w-[400px]" />
      </div>
    </div>
  )
}
