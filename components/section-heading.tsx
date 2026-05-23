import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface SectionHeadingProps {
  badge?: string
  title: string
  description?: string
  icon?: LucideIcon
  align?: "center" | "left"
  className?: string
  dark?: boolean
}

export function SectionHeading({
  badge,
  title,
  description,
  icon: Icon,
  align = "center",
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl",
        className
      )}
    >
      {(badge || Icon) && (
        <div
          className={cn(
            "flex items-center gap-3 mb-5",
            align === "center" ? "justify-center" : "justify-start"
          )}
        >
          {Icon && (
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-xl blur-lg opacity-40" />
              <div className="relative bg-gradient-to-br from-blue-600 to-indigo-600 p-2.5 rounded-xl shadow-lg">
                <Icon className="h-5 w-5 text-white" />
              </div>
            </div>
          )}
          {badge && (
            <span
              className={cn(
                "text-xs font-bold uppercase tracking-[0.2em]",
                dark ? "text-blue-300" : "text-blue-600"
              )}
            >
              {badge}
            </span>
          )}
        </div>
      )}
      <h2
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight",
          dark
            ? "text-white"
            : "bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base md:text-lg leading-relaxed",
            dark ? "text-slate-300" : "text-slate-600",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
