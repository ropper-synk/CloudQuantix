import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Server, Mail, Globe, ArrowRight, Package } from "lucide-react"

export default function PackagesPage() {
  const packageCategories = [
    {
      title: "Web Hosting",
      description: "Reliable and fast web hosting solutions for your websites",
      icon: Globe,
      href: "/packages/web-hosting",
      gradient: "from-blue-500 to-cyan-500",
      glow: "group-hover:shadow-blue-500/10",
      border: "hover:border-blue-300/60",
    },
    {
      title: "VPS Hosting",
      description: "Virtual Private Server solutions with dedicated resources",
      icon: Server,
      href: "/packages/vps",
      gradient: "from-violet-500 to-purple-600",
      glow: "group-hover:shadow-violet-500/10",
      border: "hover:border-violet-300/60",
    },
    {
      title: "Domain Email",
      description: "Professional email solutions for your business domain",
      icon: Mail,
      href: "/packages/domain-email",
      gradient: "from-amber-500 to-orange-500",
      glow: "group-hover:shadow-amber-500/10",
      border: "hover:border-amber-300/60",
    },
    {
      title: "Database Hosting",
      description: "Secure and scalable database hosting solutions",
      icon: Database,
      href: "/packages/database-hosting",
      gradient: "from-emerald-500 to-teal-600",
      glow: "group-hover:shadow-emerald-500/10",
      border: "hover:border-emerald-300/60",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <PageHeader
        title="Our Packages"
        description="Choose the perfect hosting solution for your business — scalable, secure, and backed by 24/7 expert support."
      />
      <main className="flex-1 page-content">
        <section className="container py-14 md:py-20">
          <SectionHeading
            badge="Hosting Services"
            title="Explore Our Solutions"
            description="From shared hosting to dedicated infrastructure — find the right fit for your workload."
            icon={Package}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {packageCategories.map((category, index) => (
              <Card
                key={index}
                className={`group premium-card flex flex-col h-full overflow-hidden ${category.border} ${category.glow}`}
              >
                <CardHeader className="pb-4">
                  <div
                    className={`icon-box mb-5 bg-gradient-to-br ${category.gradient} group-hover:scale-105 transition-transform duration-300`}
                  >
                    <category.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Explore our {category.title.toLowerCase()} packages and find the perfect solution for your needs.
                  </p>
                </CardContent>
                <CardFooter>
                  <Link href={category.href} className="w-full">
                    <Button
                      className={`w-full bg-gradient-to-r ${category.gradient} hover:opacity-90 text-white shadow-md group/btn`}
                    >
                      View Packages
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
