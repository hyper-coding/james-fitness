"use client"

import Link from "next/link"
import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const trainers = [
  {
    name: "James Mondal",
    role: "Head Coach",
    bio: "15+ years of experience in strength and conditioning. Former professional athlete turned fitness expert.",
    image: "/images/t1.jpeg",
    socials: { instagram: "#", facebook: "#" },
  },
  {
    name: "Alice Mondal",
    role: "Fitness Coach",
    bio: "Personal trainer specializing in body transformation and sustainable health.",
    image: "/images/t2.jpeg",
    socials: { instagram: "#", facebook: "#" },
  },
]

export function TrainersSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  return (
    <section id="trainers" className="bg-background py-20 md:py-32" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <div
          className={`mb-12 text-center md:mb-16 transition-all duration-800 ease-out ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="mb-2 font-[var(--font-oswald)] text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Expert Team
          </h3>
          <h2 className="mb-4 font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-wide text-foreground md:text-4xl lg:text-5xl">
            Meet Our Trainers
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Our certified professionals are dedicated to guiding you through your fitness journey
            with expertise and motivation.
          </p>
        </div>

        {/* Trainers Grid — 2 cards centered */}
        <div className="flex flex-wrap justify-center gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={trainer.name}
              className={`group w-full max-w-sm overflow-hidden rounded-lg bg-card transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              }`}
              style={{ transitionDelay: isVisible ? `${200 + index * 150}ms` : "0ms" }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  priority={trainer.image === "/images/t1.jpeg"}
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

                {trainer.image === "/images/t1.jpeg" && (
                  <div className="absolute inset-0 flex items-end justify-center p-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 pointer-events-auto md:pointer-events-none md:group-hover:pointer-events-auto transition-all duration-300">
                    <Link
                      href="/more-info"
                      className="w-full rounded-full bg-primary px-5 py-2 text-center text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 md:max-w-xs"
                    >
                      More Info
                    </Link>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h4 className="font-[var(--font-oswald)] text-xl font-semibold uppercase tracking-wide text-foreground">
                  {trainer.name}
                </h4>
                <p className="mb-3 text-sm font-medium text-primary">{trainer.role}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{trainer.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}