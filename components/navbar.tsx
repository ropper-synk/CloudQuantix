"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/logo"
import {
  primaryNavLinks,
  utilityNavLinks,
  socialLinks,
  serviceCategories,
} from "@/lib/site-content"
import { scrollToSection } from "@/lib/scroll-to"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  Menu,
  Search,
  ChevronDown,
  Instagram,
  Facebook,
  Linkedin,
  X,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

function goTo(href: string, pathname: string, router: ReturnType<typeof useRouter>, onDone?: () => void) {
  const isHash = href.startsWith("/#")
  if (isHash) {
    const id = href.replace("/#", "")
    if (pathname === "/") {
      scrollToSection(id)
      onDone?.()
      return
    }
    router.push(`/${href}`)
    onDone?.()
    return
  }
  router.push(href)
  onDone?.()
}

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [socialOpen, setSocialOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchQuery.trim().toLowerCase()
    if (!q) return
    const match = serviceCategories.find(
      (s) =>
        s.label.toLowerCase().includes(q) ||
        s.id.includes(q) ||
        s.description.toLowerCase().includes(q)
    )
    if (match) {
      goTo(`/#${match.sectionId}`, pathname, router)
    } else if (q.includes("develop") || q.includes("team")) {
      goTo("/#developers", pathname, router)
    } else if (q.includes("contact")) {
      goTo("/#contact", pathname, router)
    } else if (q.includes("project")) {
      goTo("/#projects", pathname, router)
    } else if (q.includes("partner")) {
      goTo("/#partners", pathname, router)
    } else {
      goTo("/#services", pathname, router)
    }
    setSearchQuery("")
  }

  const onHome = pathname === "/"
  const navBtn = cn(
    "text-sm font-medium transition-colors px-3 py-2 rounded-lg",
    isScrolled || !onHome
      ? "text-slate-600 hover:text-blue-600 hover:bg-slate-100/80"
      : "text-white/95 hover:text-white hover:bg-white/15"
  )

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled || !onHome
          ? "bg-white/70 backdrop-blur-md shadow-sm border-b border-slate-200/80"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container flex h-16 md:h-20 items-center gap-3 md:gap-6">
        {/* Left nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1 min-w-0">
          {primaryNavLinks.map((item) =>
            item.label === "Services" ? (
              <DropdownMenu key={item.href}>
                <DropdownMenuTrigger className={cn(navBtn, "inline-flex items-center gap-1 outline-none")}>
                  Services
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56 rounded-xl border-slate-200/80 shadow-lg">
                  <DropdownMenuItem
                    className="cursor-pointer font-medium"
                    onClick={() => goTo("/#services", pathname, router)}
                  >
                    All Services
                  </DropdownMenuItem>
                  {serviceCategories.map((cat) => (
                    <DropdownMenuItem
                      key={cat.id}
                      className="cursor-pointer"
                      onClick={() => goTo(`/#${cat.sectionId}`, pathname, router)}
                    >
                      {cat.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                key={item.href}
                type="button"
                onClick={() => goTo(item.href, pathname, router)}
                className={navBtn}
              >
                {item.label}
              </button>
            )
          )}
        </nav>

        {/* Center logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 translate-y-1 shrink-0 transition-opacity hover:opacity-90"
        >
          <Logo size="nav" priority />
        </Link>

        {/* Right: search + links */}
        <div className="flex items-center gap-2 md:gap-3 flex-1 justify-end min-w-0">
          <form
            onSubmit={handleSearch}
            className="hidden sm:flex items-center relative max-w-[180px] lg:max-w-[220px] flex-1"
          >
            <Search
              className={cn(
                "absolute left-3 h-4 w-4 pointer-events-none",
                isScrolled || !onHome ? "text-slate-400" : "text-white/70"
              )}
            />
            <input
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                "w-full h-9 pl-9 pr-3 text-sm rounded-full border outline-none transition-all focus:ring-2 focus:ring-blue-500/20",
                isScrolled || !onHome
                  ? "border-slate-200/90 bg-slate-50/50 text-slate-900 focus:bg-white/80 focus:border-blue-300"
                  : "border-white/30 bg-white/10 text-white placeholder:text-white/60 focus:bg-white/20 focus:border-white/50"
              )}
              aria-label="Search services"
            />
          </form>

          <div className="hidden lg:flex items-center gap-1">
            {utilityNavLinks.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => goTo(item.href, pathname, router)}
                className={cn(navBtn, "whitespace-nowrap")}
              >
                {item.label}
              </button>
            ))}
            <DropdownMenu open={socialOpen} onOpenChange={setSocialOpen}>
              <DropdownMenuTrigger className={cn(navBtn, "inline-flex items-center gap-1")}>
                Social
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl">
                {socialLinks.map((s) => (
                  <DropdownMenuItem key={s.href} asChild>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
                      {s.label}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className={cn(
                  "md:hidden p-2 rounded-lg",
                  isScrolled || !onHome
                    ? "text-slate-600 hover:bg-slate-100"
                    : "text-white hover:bg-white/15"
                )}
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white border-slate-200 w-[300px] p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <MobileMenu pathname={pathname} router={router} onClose={() => setIsOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function MobileMenu({
  pathname,
  router,
  onClose,
}: {
  pathname: string
  router: ReturnType<typeof useRouter>
  onClose: () => void
}) {
  const go = (href: string) => {
    goTo(href, pathname, router, onClose)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-slate-100">
        <Logo size="sm" />
        <button type="button" onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {primaryNavLinks.map((item) => (
          <button
            key={item.href}
            type="button"
            onClick={() => go(item.href)}
            className="w-full text-left px-4 py-3 rounded-xl text-slate-700 font-medium hover:bg-slate-50"
          >
            {item.label}
          </button>
        ))}
        <p className="px-4 pt-4 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Services
        </p>
        {serviceCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => go(`/#${cat.sectionId}`)}
            className="w-full text-left px-4 py-2.5 rounded-lg text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-700"
          >
            {cat.label}
          </button>
        ))}
        <div className="border-t border-slate-100 my-3" />
        {utilityNavLinks.map((item) => (
          <button
            key={item.href}
            type="button"
            onClick={() => go(item.href)}
            className="w-full text-left px-4 py-3 rounded-xl text-slate-700 font-medium hover:bg-slate-50"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="p-4 border-t border-slate-100 flex gap-3">
        {socialLinks.map((s) => (
          <a
            key={s.href}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-600"
          >
            {s.icon === "instagram" && <Instagram className="h-4 w-4" />}
            {s.icon === "facebook" && <Facebook className="h-4 w-4" />}
            {s.icon === "linkedin" && <Linkedin className="h-4 w-4" />}
          </a>
        ))}
      </div>
    </div>
  )
}
