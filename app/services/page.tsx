import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { SectionHeading } from "@/components/section-heading"
import { softwareServices } from "@/lib/site-content"
import { Button } from "@/components/ui/button"
import { Database, Server, Mail, Globe, Shield, Headphones, Gauge, Clock, Layers, ArrowRight } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      <Navbar />
      <PageHeader
        title="Our Services"
        description="Hosting infrastructure and software development — unified under CloudQuantix."
      />
      <main className="flex-1">
        <section className="container py-16 px-4">
          <SectionHeading
            badge="Hosting"
            title="Data Center & Hosting"
            description="Reliable infrastructure for websites, applications, and business workloads."
            icon={Server}
            dark
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <Globe className="h-10 w-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Web Hosting</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                High-performance hosting for websites of all sizes with SSD storage and SSL.
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex gap-2"><Gauge className="h-4 w-4 text-cyan-400" /> SSD & 99.9% uptime</li>
                <li className="flex gap-2"><Shield className="h-4 w-4 text-cyan-400" /> Security & backups</li>
                <li className="flex gap-2"><Headphones className="h-4 w-4 text-cyan-400" /> 24/7 support</li>
              </ul>
              <Link href="/packages/web-hosting" className="inline-block mt-6">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-500 text-white">Learn more</Button>
              </Link>
            </div>
            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <Server className="h-10 w-10 text-emerald-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">VPS & Infrastructure</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Dedicated virtual resources with full control and scalable performance.
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex gap-2"><Clock className="h-4 w-4 text-cyan-400" /> KVM virtualization</li>
                <li className="flex gap-2"><Database className="h-4 w-4 text-cyan-400" /> Database hosting</li>
                <li className="flex gap-2"><Mail className="h-4 w-4 text-cyan-400" /> Domain email</li>
              </ul>
              <Link href="/packages/vps" className="inline-block mt-6">
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-500 text-white">Learn more</Button>
              </Link>
            </div>
          </div>

          <SectionHeading
            badge="Development"
            title="Software Development"
            description="Custom digital products built and deployed on our infrastructure."
            icon={Layers}
            dark
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {softwareServices.slice(0, 4).map((s) => (
              <div key={s.title} className="glass-dark rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all">
                <s.icon className="h-8 w-8 text-cyan-400 mb-3" />
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{s.description}</p>
                <Link href={s.href}>
                  <span className="text-cyan-400 text-sm font-medium flex items-center gap-1">
                    Details <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/development">
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                All Development Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
