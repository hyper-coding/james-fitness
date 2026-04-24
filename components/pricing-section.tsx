"use client"

import { Check } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const plans = [
  {
    name: "Silver Plan",
    price: "749",
    period: "30 days",
    description: "Best for short-term fitness goals",
    features: [
      "1 diet chart",
      "1 workout chart",
    ],
    popular: false,
  },
  {
    name: "Gold Plan",
    price: "2999",
    period: "90 days",
    description: "Ideal for consistent transformation",
    features: [
      "2 diet charts",
      "2 workout charts",
    ],
    popular: true,
  },
  {
    name: "Diamond Plan",
    price: "4499",
    period: "Half Yearly",
    description: "Advanced fitness commitment plan",
    features: [
      "3 diet charts",
      "3 workout charts",
    ],
    popular: false,
  },
  {
    name: "Platinum Plan",
    price: "5499",
    period: "Annual",
    description: "Complete long-term fitness package",
    features: [
      "4 diet charts",
      "4 workout charts",
    ],
    popular: false,
  },
]

export function PricingSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  return (
    <section id="pricing" className="bg-card py-20 md:py-32" ref={sectionRef}>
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
            Membership Plans
          </h3>
          <h2 className="mb-4 font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-wide text-foreground md:text-4xl lg:text-5xl">
            Choose Your Plan
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Flexible membership options designed to fit your lifestyle and help you achieve your
            fitness goals.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`group relative overflow-hidden rounded-lg p-6 transition-all duration-700 ease-out hover:-translate-y-2 md:p-8 ${
                plan.popular
                  ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                  : "bg-background"
              } ${
                isVisible 
                  ? "opacity-100 translate-y-0 scale-100" 
                  : "opacity-0 translate-y-16 scale-95"
              }`}
              style={{ transitionDelay: isVisible ? `${200 + index * 150}ms` : "0ms" }}
            >
              {plan.popular && (
                <div className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
                  Most Popular
                </div>
              )}

              <h4
                className={`mb-2 font-[var(--font-oswald)] text-2xl font-bold uppercase tracking-wide ${
                  plan.popular ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {plan.name}
              </h4>
              <p
                className={`mb-6 text-sm ${
                  plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"
                }`}
              >
                {plan.description}
              </p>

              <div className="mb-6">
                <span
                  className={`font-[var(--font-oswald)] text-5xl font-bold ${
                    plan.popular ? "text-primary-foreground" : "text-foreground"
                  }`}
                >
                  ₹{plan.price}
                </span>
                <span
                  className={`text-sm ${
                    plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  /{plan.period}
                </span>
              </div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check
                      className={`h-5 w-5 flex-shrink-0 ${
                        plan.popular ? "text-primary-foreground" : "text-primary"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-primary-foreground/90" : "text-muted-foreground"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white transition-opacity duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100">
                This can be your best choice!
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
