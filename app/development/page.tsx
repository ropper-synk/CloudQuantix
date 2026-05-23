import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { PlatformStatsSection } from "@/components/sections/platform-stats-section"
import { SoftwareDevelopmentSection } from "@/components/sections/software-development-section"
import { TechStackSection } from "@/components/sections/tech-stack-section"
import { DevelopersSection } from "@/components/sections/developers-section"
import { PartnersSection } from "@/components/sections/partners-section"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users } from "lucide-react"

export default function DevelopmentPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <PageHeader
        title="Website & Software Development"
        description="End-to-end digital solutions — websites, mobile apps, desktop software, ERP, e-commerce, and AI automation."
      />
      <main className="flex-1">
        <section className="container py-12 px-4 text-center">
          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            CloudQuantix combines software engineering expertise with our own hosting infrastructure,
            so your applications are built and deployed by the same team.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <Link href="/development/android">
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
                Android Development
              </Button>
            </Link>
            <Link href="/development/desktop">
              <Button className="bg-gradient-to-r from-violet-500 to-purple-600 text-white">
                Desktop Development
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                Get a Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/#clients">
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-0 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40">
                <Users className="mr-2 h-4 w-4" />
                Trusted Clients
              </Button>
            </Link>
          </div>
        </section>
        <SoftwareDevelopmentSection />
        <PlatformStatsSection />
        <TechStackSection />
        <DevelopersSection />
        <PartnersSection />
      </main>
      <Footer />
    </div>
  )
}
