"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function CTASection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-primary/80 py-20 md:py-32">
      {/* Background Pattern - Lowered opacity */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute left-0 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-foreground blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
        <h2 
          className={`mb-4 font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-wide text-primary-foreground md:text-4xl lg:text-5xl transition-all duration-800 ease-out ${
            isVisible 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-8"
          }`}
        >
          Start Your Fitness Journey Today
        </h2>
        <p 
          className={`mb-8 text-lg text-primary-foreground/80 transition-all duration-800 ease-out ${
            isVisible 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: isVisible ? "150ms" : "0ms" }}
        >
          Join thousands of members who have transformed their lives. Your first step towards a
          healthier, stronger you starts here.
        </p>
        <div 
          className={`flex flex-col items-center justify-center gap-4 sm:flex-row transition-all duration-800 ease-out ${
            isVisible 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: isVisible ? "300ms" : "0ms" }}
        >
          
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 bg-transparent px-8 text-primary-foreground hover:bg-primary-foreground/10"
            asChild
          >
            <Link href="#contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
