'use client'

import { useState, useEffect } from 'react'
import { Zap, Shield, Globe } from 'lucide-react'
import { Logo } from '@/components/logo'

interface SplashIntroProps {
  onComplete?: () => void
}

export default function SplashIntro({ onComplete }: SplashIntroProps) {
  const [show, setShow] = useState(true)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const phase1Timer = setTimeout(() => setPhase(1), 2000)
    const phase2Timer = setTimeout(() => setPhase(2), 3500)
    const hideTimer = setTimeout(() => {
      setShow(false)
      onComplete?.()
    }, 4000)

    return () => {
      clearTimeout(phase1Timer)
      clearTimeout(phase2Timer)
      clearTimeout(hideTimer)
    }
  }, [onComplete])

  if (!show) return null

  const features = [
    { icon: Zap, text: 'Lightning Fast', delay: '200ms' },
    { icon: Shield, text: 'Secure & Reliable', delay: '400ms' },
    { icon: Globe, text: 'Global Infrastructure', delay: '600ms' },
  ]

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-700 ${phase === 2 ? 'opacity-0' : 'opacity-100'}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAzMHYySDI0di0yaDEyek0zNiAyNnYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6">
        <div className={`relative mb-10 transition-all duration-700 ${phase >= 1 ? 'scale-90 opacity-80' : 'scale-100 opacity-100'}`}>
          <div className="absolute inset-0 bg-blue-500/25 rounded-3xl blur-2xl scale-110" />
          <div className="relative">
            <Logo size="xl" priority className="drop-shadow-2xl" />
          </div>
        </div>

        <div className={`flex flex-wrap justify-center gap-4 transition-all duration-500 ${phase >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
              style={{
                animation: `slide-up-fade 0.5s ease-out ${feature.delay} forwards`,
                opacity: 0,
              }}
            >
              <feature.icon className="w-4 h-4 text-blue-300" />
              <span className="text-sm text-white/90">{feature.text}</span>
            </div>
          ))}
        </div>

        <div className={`mt-8 w-48 h-1 bg-white/10 rounded-full overflow-hidden transition-all duration-500 ${phase >= 1 ? 'opacity-100' : 'opacity-50'}`}>
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500 rounded-full"
            style={{
              width: phase >= 1 ? '100%' : '30%',
              transition: 'width 1.5s ease-in-out',
            }}
          />
        </div>
      </div>

      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-white/10 rounded-tl-2xl" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-white/10 rounded-tr-2xl" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-white/10 rounded-bl-2xl" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-white/10 rounded-br-2xl" />
    </div>
  )
}
