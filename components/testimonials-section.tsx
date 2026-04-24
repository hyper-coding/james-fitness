"use client"

import { Star, Quote } from "lucide-react"

type Review = {
  author_name: string
  rating: number
  text: string
  profile_photo_url: string
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <div className="mb-12 text-center md:mb-16">
          <h3 className="mb-2 font-[var(--font-oswald)] text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Testimonials
          </h3>
          <h2 className="mb-4 font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-wide text-foreground md:text-4xl lg:text-5xl">
            What Our Members Say
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Real stories from real people who transformed their lives at James Fitness.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-4xl rounded-lg shadow-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14728.684836449764!2d88.37249195000001!3d22.64740435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89d0bbdc23db1%3A0x8d2ebd5c019479df!2sJames%20fitness!5e0!3m2!1sen!2sin!4v1775373784907!5m2!1sen!2sin"
              width="100%"
              frameBorder="0"
              allowFullScreen
              loading="lazy"
              title="Google Maps Reviews"
              className="w-full h-64 md:h-[400px] border-0 rounded-lg"
            ></iframe>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://share.google/eAeLg7I9qRZqVUApN"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            View All Reviews
          </a>
        </div>
      </div>
    </section>
  )
}
