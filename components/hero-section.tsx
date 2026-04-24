"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

interface HeroSectionProps {
  visible: boolean
}

export function HeroSection({ visible }: HeroSectionProps) {
  return (
    <section
      id="home"
      className={`relative flex min-h-screen items-center justify-center overflow-hidden transition-all duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-gym.jpg"
          alt="James Fitness gym interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center md:px-8 md:text-left">
        <div
          className={`max-w-3xl transition-all delay-300 duration-700 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-2 font-[var(--font-oswald)] text-sm font-medium uppercase tracking-[0.3em] text-primary md:text-base">
            Welcome to James Fitness
          </h2>
          <h1 className="mb-6 font-[var(--font-oswald)] text-4xl font-bold uppercase leading-tight tracking-wide text-foreground md:text-5xl lg:text-7xl">
            Transform Your Body,{" "}
            <span className="text-primary">Transform Your Life</span>
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Unleash your potential with world-class equipment, expert trainers, and a community
            dedicated to helping you achieve your fitness goals. Your journey starts here.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <Button
              size="lg"
              className="bg-primary px-8 text-primary-foreground hover:bg-primary/90"
              asChild
            >
              <Link href="#pricing">View Plans</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <Link
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground transition-colors hover:text-primary"
      >
        <ChevronDown className="h-8 w-8" />
      </Link>
    </section>
  )
}
