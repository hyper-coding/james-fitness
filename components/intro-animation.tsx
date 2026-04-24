"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

interface IntroAnimationProps {
  onComplete: () => void
}

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<"initial" | "center" | "moving" | "complete">("initial")

  useEffect(() => {
    // Phase 0: Initial delay for smooth load
    const initialTimer = setTimeout(() => {
      setPhase("center")
    }, 100)

    // Phase 1: Logo appears in center (0-1.6s)
    const moveTimer = setTimeout(() => {
      setPhase("moving")
    }, 1600)

    // Phase 2: Logo fades out smoothly (1.6-2s)
    const completeTimer = setTimeout(() => {
      setPhase("complete")
      onComplete()
    }, 2000)

    return () => {
      clearTimeout(initialTimer)
      clearTimeout(moveTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  if (phase === "complete") return null

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-all duration-500 ease-out ${
        phase === "moving" ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      <div
        className={`flex items-center gap-3 transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
          phase === "initial"
            ? "opacity-0 scale-50"
            : phase === "center"
            ? "opacity-100 scale-100 duration-500"
            : "opacity-0 scale-75 -translate-y-8 duration-500"
        }`}
      >
        <div className="relative">
          <Image
            src="/images/logo.png"
            alt="James Fitness Logo"
            width={120}
            height={120}
            className={`h-24 w-24 md:h-32 md:w-32 transition-all duration-500 ${
              phase === "center" ? "animate-pulse" : ""
            }`}
            priority
          />
          <div 
            className={`absolute inset-0 rounded-full bg-primary/20 blur-xl transition-all duration-500 ${
              phase === "center" ? "opacity-100 scale-150" : "opacity-0 scale-100"
            }`} 
          />
        </div>
        <div className="flex flex-col">
          <span 
            className={`font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-wider text-foreground md:text-4xl transition-all duration-500 ${
              phase === "initial" ? "translate-x-4 opacity-0" : "translate-x-0 opacity-100"
            }`}
            style={{ transitionDelay: phase === "center" ? "50ms" : "0ms" }}
          >
            James
          </span>
          <span 
            className={`font-[var(--font-oswald)] text-xl font-medium uppercase tracking-widest text-primary md:text-2xl transition-all duration-500 ${
              phase === "initial" ? "translate-x-4 opacity-0" : "translate-x-0 opacity-100"
            }`}
            style={{ transitionDelay: phase === "center" ? "100ms" : "0ms" }}
          >
            Fitness
          </span>
        </div>
      </div>
    </div>
  )
}
