import Link from "next/link"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { Building2, ExternalLink } from "lucide-react"

export function AboutInstitute() {
  return (
    <section className="container py-12 md:py-24">
      <SectionHeading
        badge="About Us"
        title="About CloudQuantix"
        description="Learn more about CloudQuantix Technology & ERP Solutions"
        icon={Building2}
      />

      <Card className="premium-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="relative h-[300px] lg:h-full min-h-[280px] flex items-center justify-center p-8 bg-transparent">
            <Logo size="xl" priority />
          </div>
          <CardContent className="p-8 lg:p-10 flex flex-col">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">CloudQuantix Technology</h3>
            <div className="space-y-4 text-muted-foreground flex-1">
              <p>
                CloudQuantix Technology, established as a leading innovator in ERP and Data Center solutions, provides 
                comprehensive digital infrastructure management for modern enterprises.
              </p>
              <p>
                Our platform offers integrated modules for finance, human resources, inventory management, and customer relations, 
                alongside world-class hosting services including VPS, dedicated servers, and cloud storage.
              </p>
              <p>
                CloudQuantix has been recognized for excellence in digital transformation and recognized as a 
                premier provider of secure, scalable technology solutions.
              </p>
              <p>
                Our infrastructure is equipped with state-of-the-art monitoring, redundant power systems, and 
                high-speed global connectivity to ensure 99.9% uptime.
              </p>
            </div>
            <div className="mt-8">
              <Link href="https://cloudquantix.com" target="_blank" rel="noopener noreferrer">
                <Button className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md rounded-xl">
                  Visit Official Website
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </div>
      </Card>
    </section>
  )
}
