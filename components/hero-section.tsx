"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { ArrowRight, Sparkles, Zap, Shield, Globe } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description: string;
}

// Floating particle component
function Particle({ delay, duration, size, startX, startY }: { 
  delay: number; 
  duration: number; 
  size: number; 
  startX: number; 
  startY: number; 
}) {
  return (
    <div
      className="absolute rounded-full bg-gradient-to-r from-blue-400/30 to-purple-400/30 blur-sm animate-float"
      style={{
        width: size,
        height: size,
        left: `${startX}%`,
        top: `${startY}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    />
  );
}

// Feature badge component
function FeatureBadge({ icon: Icon, text, delay }: { icon: React.ElementType; text: string; delay: number }) {
  return (
    <div 
      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 animate-slide-up-fade"
      style={{ animationDelay: `${delay}ms` }}
    >
      <Icon className="w-4 h-4 text-blue-300" />
      <span className="text-sm text-white/90">{text}</span>
    </div>
  );
}

export function HeroSection({ title, subtitle, description }: HeroSectionProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
      {/* Navbar Overlay */}
      <div className="absolute top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Animated Background Layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float"
          style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-float-slow"
          style={{ transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)` }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-indigo-500/10 via-transparent to-transparent" />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAzMHYySDI0di0yaDEyek0zNiAyNnYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        
        {/* Animated lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <line x1="0" y1="30%" x2="100%" y2="30%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-pulse" />
          <line x1="0" y1="70%" x2="100%" y2="70%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '1s' }} />
        </svg>

        {/* Floating particles */}
        <Particle delay={0} duration={8} size={6} startX={10} startY={20} />
        <Particle delay={1} duration={10} size={4} startX={80} startY={30} />
        <Particle delay={2} duration={12} size={8} startX={50} startY={80} />
        <Particle delay={3} duration={9} size={5} startX={20} startY={70} />
        <Particle delay={4} duration={11} size={7} startX={90} startY={60} />
        <Particle delay={5} duration={7} size={4} startX={40} startY={10} />
      </div>

      {/* Main Content */}
      <div className="container relative z-10 px-4 pt-32 pb-20 md:pt-40 md:pb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
        {/* Left Content */}
        <div className="space-y-8 text-center lg:text-left">
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-400/30 ${isLoaded ? 'animate-bounce-in' : 'opacity-0'}`}>
            <Sparkles className="w-4 h-4 text-blue-300" />
            <span className="text-sm font-medium text-blue-200">Next-Generation Hosting Solutions</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.1] ${isLoaded ? 'animate-slide-up-fade' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
              <span className="block bg-gradient-to-r from-white via-blue-100 to-indigo-200 bg-clip-text text-transparent">
                {title}
              </span>
            </h1>
          </div>

          {/* Description */}
          <div className={`space-y-4 text-base md:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 ${isLoaded ? 'animate-slide-up-fade' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
            {subtitle ? (
              <p className="leading-relaxed whitespace-pre-line">{subtitle}</p>
            ) : (
              <p className="leading-relaxed">{description}</p>
            )}
          </div>

          {/* Feature Badges */}
          <div className={`flex flex-wrap justify-center lg:justify-start gap-3 ${isLoaded ? 'animate-slide-up-fade' : 'opacity-0'}`} style={{ animationDelay: '600ms' }}>
            <FeatureBadge icon={Zap} text="99.9% Uptime" delay={700} />
            <FeatureBadge icon={Shield} text="24/7 Security" delay={800} />
            <FeatureBadge icon={Globe} text="Global CDN" delay={900} />
          </div>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 flex-wrap ${isLoaded ? 'animate-slide-up-fade' : 'opacity-0'}`} style={{ animationDelay: '1000ms' }}>
            <Link href="/packages">
              <Button
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-size-200 hover:bg-pos-100 text-white px-8 py-6 rounded-xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-blue-500/25 text-base font-semibold"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Hosting Packages
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-size-200 group-hover:bg-pos-100 transition-all duration-500" />
              </Button>
            </Link>
            <Link href="/development">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-6 rounded-xl shadow-lg shadow-cyan-500/20 text-base font-semibold transition-all hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  Software Services
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="group bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 px-8 py-6 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 text-base font-semibold"
              >
                <span className="flex items-center gap-2">
                  Contact Sales
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className={`flex items-center justify-center lg:justify-start gap-6 pt-4 ${isLoaded ? 'animate-slide-up-fade' : 'opacity-0'}`} style={{ animationDelay: '1200ms' }}>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-slate-900" />
                ))}
              </div>
              <span className="text-sm text-slate-400">Trusted by 500+ businesses</span>
            </div>
          </div>
        </div>

        {/* Right Side - 3D Illustration */}
        <div className={`relative flex justify-center ${isLoaded ? 'animate-slide-up-fade' : 'opacity-0'}`} style={{ animationDelay: '500ms' }}>
          <div className="relative w-full max-w-lg">
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30 blur-3xl animate-pulse-glow rounded-full" />
            
            {/* Main image container with glass effect */}
            <div className="relative glass-dark rounded-3xl p-4 border border-white/10">
              <Image
                src="/hero.png"
                alt="Data Center Illustration"
                width={500}
                height={500}
                className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl animate-float"
              />
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-green-400 to-emerald-500 text-white px-4 py-2 rounded-xl shadow-lg animate-float-slow">
                <span className="text-sm font-bold">99.9% Uptime</span>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-xl shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-sm font-bold">24/7 Support</span>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full animate-spin-slow" />
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/3 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '20s' }} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Custom styles for gradient animation */}
      <style jsx>{`
        .bg-size-200 {
          background-size: 200% 100%;
        }
        .bg-pos-100 {
          background-position: 100% 0;
        }
      `}</style>
    </section>
  );
}