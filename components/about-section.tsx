"use client"

import Image from "next/image"
import { Award, Users, Dumbbell, Clock } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const stats = [
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Users, value: "5000+", label: "Happy Members" },
  { icon: Dumbbell, value: "20+", label: "Equipment" },
  { icon: Clock, value: "6AM - 1PM, 4PM - 10 PM", label: "Open Hours" },
]

export function AboutSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.15 })

  return (
    <section id="about" className="bg-background py-20 md:py-32" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div 
            className={`relative transition-all duration-1000 ease-out ${
              isVisible 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/GYM_PIC.jpeg"
                alt="James Fitness facility"
                fill
                className="object-cover"
              />
            </div>
            <div 
              className={`absolute -bottom-6 -right-6 hidden rounded-lg bg-primary p-6 md:block transition-all duration-700 ease-out ${
                isVisible 
                  ? "opacity-100 scale-100" 
                  : "opacity-0 scale-75"
              }`}
              style={{ transitionDelay: isVisible ? "400ms" : "0ms" }}
            >
              <div className="text-center">
                <span className="block font-[var(--font-oswald)] text-4xl font-bold text-primary-foreground">
                  15+
                </span>
                <span className="text-sm text-primary-foreground/80">Years of Excellence</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div 
            className={`transition-all duration-1000 ease-out ${
              isVisible 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 translate-x-12"
            }`}
            style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}
          >
            <h3 className="mb-2 font-[var(--font-oswald)] text-sm font-medium uppercase tracking-[0.3em] text-primary">
              About Us
            </h3>
            <h2 className="mb-6 font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-wide text-foreground md:text-4xl lg:text-5xl">
              More Than Just a Gym
            </h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              At James Fitness, we believe fitness is a lifestyle, not just a destination. Our
              state-of-the-art facility combines cutting-edge equipment with a motivating atmosphere
              to help you push beyond your limits.
            </p>
            <p className="mb-8 leading-relaxed text-muted-foreground">
              Whether you&apos;re a beginner taking your first steps or an experienced athlete seeking new
              challenges, our expert trainers and supportive community are here to guide you every
              step of the way.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`flex items-center gap-4 rounded-lg bg-card p-4 transition-all duration-700 ease-out hover:bg-muted ${
                    isVisible 
                      ? "opacity-100 translate-y-0" 
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: isVisible ? `${500 + index * 100}ms` : "0ms" }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <span className="block font-[var(--font-oswald)] text-2xl font-bold text-foreground">
                      {stat.value}
                    </span>
                    <span className="text-xs text-muted-foreground">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
