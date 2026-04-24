"use client"

import { User, Dumbbell, Heart, Scale } from "lucide-react"

const services = [
  {
    icon: User,
    title: "Personal Training",
    description:
      "One-on-one sessions with certified trainers who create customized workout plans tailored to your specific goals and fitness level.",
  },
  {
    icon: Dumbbell,
    title: "Strength Training",
    description:
      "Build muscle, increase power, and boost metabolism with our comprehensive strength training programs and premium free weights.",
  },
  {
    icon: Heart,
    title: "Cardio Training",
    description:
      "Improve heart health and endurance with state-of-the-art cardio equipment including treadmills, bikes, and rowing machines.",
  },
  {
    icon: Scale,
    title: "Weight Loss Programs",
    description:
      "Achieve sustainable weight loss with our science-backed programs combining nutrition guidance, exercise, and accountability.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-card py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <div className="mb-12 text-center md:mb-16">
          <h3 className="mb-2 font-[var(--font-oswald)] text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Our Services
          </h3>
          <h2 className="mb-4 font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-wide text-foreground md:text-4xl lg:text-5xl">
            What We Offer
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Comprehensive fitness solutions designed to help you reach your goals, no matter where
            you&apos;re starting from.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-lg bg-background p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary">
                <service.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h4 className="mb-3 font-[var(--font-oswald)] text-xl font-semibold uppercase tracking-wide text-foreground">
                {service.title}
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
