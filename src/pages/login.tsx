"use client"

import { Home, Moon, QrCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedBackground } from "../components/animated-bg"

export default function LoginPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#1a0b2e]">
      <AnimatedBackground />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-6">
        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10"
          aria-label="Home"
        >
          <Home className="h-5 w-5 text-white" />
        </button>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10"
          aria-label="Toggle theme"
        >
          <Moon className="h-5 w-5 text-white" />
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex min-h-[calc(100vh-88px)] flex-col items-center justify-center px-6">
        <div className="w-full max-w-md space-y-8 text-center">
          {/* Title with fade-in animation */}
          <div className="animate-fade-in-up space-y-3">
            <h1 className="text-5xl font-extrabold text-white md:text-6xl">Mero Temazo</h1>
            <p className="text-lg text-white/70">Escanea, pide y comparte en tu discoteca favorita</p>
          </div>

          {/* Buttons with staggered animation */}
          <div className="animate-fade-in-up space-y-4 [animation-delay:200ms]">
            <Button
              size="lg"
              className="cursor-pointer group relative h-14 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-purple-500 text-base font-semibold text-white shadow-lg shadow-purple-500/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-purple-500/60"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-400 opacity-0 transition-opacity group-hover:opacity-100" />
              <QrCode className="relative mr-2 h-5 w-5" />
              <span className="relative">Escanear QR</span>
            </Button>

            <Button className="rounded-2xl h-14 cursor-pointer w-full text-base bg-white/5 text-white/60 transition-colors hover:text-white/90 hover:border-2 hover:bg-white/5">
              Iniciar sesión
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
