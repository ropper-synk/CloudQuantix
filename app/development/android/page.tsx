import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Smartphone, Check, ArrowRight } from "lucide-react"

const features = [
  "Native Android UI with Material Design",
  "Offline-first architecture & local storage",
  "REST API & cloud backend integration",
  "Push notifications & real-time updates",
  "Play Store deployment support",
  "Secure authentication & role-based access",
]

export default function AndroidDevelopmentPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      <Navbar />
      <PageHeader
        title="Android Application Development"
        description="Professional Android apps for business, education, e-commerce, and internal operations."
      />
      <main className="flex-1 container py-16 px-4">
        <div className="max-w-3xl mx-auto glass-dark rounded-2xl p-8 md:p-12 border border-white/10">
          <div className="icon-box bg-gradient-to-br from-emerald-500 to-teal-600 mb-6">
            <Smartphone className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Build for the Android Ecosystem</h2>
          <p className="text-slate-400 leading-relaxed mb-8">
            We design and develop Android applications that connect to your existing systems,
            hosted on CloudQuantix infrastructure when needed.
          </p>
          <ul className="space-y-3 mb-10">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-slate-300">
                <Check className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/development">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                All Development Services
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
