"use client"

import Link from "next/link";
import { Logo } from "@/components/logo";
import { Facebook, Instagram, Twitter, Linkedin, Github, Mail, Phone, MapPin, ArrowRight, Heart, Zap, Shield, Globe, LayoutDashboard, Cpu } from "lucide-react";

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3000/admin";

export function Footer() {
  const quickLinks = [
    { name: "Website Development", href: "/#services" },
    { name: "Android Apps", href: "/development/android" },
    { name: "Desktop & ERP", href: "/development/desktop" },
    { name: "Our Projects", href: "/#projects" },
    { name: "Partners", href: "/#partners" },
    { name: "Hosting (Support)", href: "/packages/web-hosting" },
  ];

  const supportLinks = [
    { name: "Contact Us", href: "/contact" },
    { name: "FAQ", href: "/faq" },
    { name: "Documentation", href: "/docs" },
    { name: "Status Page", href: "/status" },
  ];

  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
    { name: "Press Kit", href: "/press" },
  ];

  return (
    <footer className="relative bg-slate-50 border-t border-slate-200 text-slate-800 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAzMHYySDI0di0yaDEyek0zNiAyNnYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

        {/* Floating Tech Icons */}
        <div className="absolute -bottom-10 -right-10 opacity-10 animate-float-slow text-blue-600">
          <Cpu size={120} strokeWidth={1} />
        </div>
        <div className="absolute top-20 -left-10 opacity-5 animate-float text-purple-600">
          <Cpu size={80} strokeWidth={1} />
        </div>
      </div>

      <div className="container relative z-10 px-4 pt-16 pb-8">
        <div className="mb-12 pb-12 border-b border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
                Hosting + <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Software Development</span>
              </h2>
              <p className="text-slate-600 text-lg">
                One partner for infrastructure, websites, mobile apps, and custom business software.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Link href="/packages">
                <button className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-blue-500/25 flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/contact">
                <button className="bg-white hover:bg-slate-50 text-slate-800 px-6 py-3 rounded-xl font-medium transition-all duration-300 border border-slate-200">
                  Contact Sales
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <Logo size="md" className="max-w-[200px]" />
            <p className="text-sm text-slate-600 leading-relaxed">
              Next-generation data center solutions ensuring high availability, security, and efficient management of IT infrastructure.
            </p>
            <div className="flex space-x-3 pt-2">
              <Link href="#" className="w-10 h-10 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 flex items-center justify-center transition-all duration-300 group">
                <Facebook className="h-4 w-4 text-slate-500 group-hover:text-blue-600 transition-colors" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 flex items-center justify-center transition-all duration-300 group">
                <Twitter className="h-4 w-4 text-slate-500 group-hover:text-blue-600 transition-colors" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 flex items-center justify-center transition-all duration-300 group">
                <Instagram className="h-4 w-4 text-slate-500 group-hover:text-blue-600 transition-colors" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 flex items-center justify-center transition-all duration-300 group">
                <Linkedin className="h-4 w-4 text-slate-500 group-hover:text-blue-600 transition-colors" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 flex items-center justify-center transition-all duration-300 group">
                <Github className="h-4 w-4 text-slate-500 group-hover:text-blue-600 transition-colors" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-900">
              <Zap className="w-4 h-4 text-blue-600" />
              Services
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-slate-600 hover:text-blue-700 transition-colors duration-300 flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                    <span className="text-sm">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-900">
              <Shield className="w-4 h-4 text-blue-600" />
              Support
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-slate-600 hover:text-blue-700 transition-colors duration-300 flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                    <span className="text-sm">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="contact">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-900">
              <Globe className="w-4 h-4 text-blue-600" />
              Contact
            </h3>
            <address className="not-italic space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>Satara, Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <Link href="mailto:info@cloudquantix.com" className="hover:text-blue-700 transition-colors">
                  info@cloudquantix.com
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <Link href="tel:+918668428513" className="hover:text-blue-700 transition-colors">
                  +91 8668428513
                </Link>
              </div>
            </address>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <h3 className="font-bold mb-3 flex items-center gap-2 text-slate-900">
                <LayoutDashboard className="w-4 h-4 text-blue-600" />
                Admin
              </h3>
              <Link
                href={ADMIN_URL}
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
              >
                Admin Dashboard
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-200">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span>© {new Date().getFullYear()} CloudQuantix Technology</span>
            <span className="text-slate-400">•</span>
            <span>All rights reserved</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            {companyLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-slate-600 hover:text-blue-700 transition-colors">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-600">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> in India
          </div>
        </div>
      </div>
    </footer>
  );
}
