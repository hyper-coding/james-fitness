import Image from "next/image"
import Link from "next/link"

const certificates = [
  { src: "/images/c1.jpeg", title: "Diploma in Personal Training" },
  { src: "/images/c2.jpeg", title: "Certificate of Achievement" },
  { src: "/images/c3.jpeg", title: "Certificate of Registration" },
  { src: "/images/c4.jpeg", title: "REPS India Registration" },
]

export default function MoreInfoPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-primary">Trainer Showcase</p>
              <h1 className="mt-3 text-3xl font-[var(--font-oswald)] font-bold uppercase tracking-wide text-foreground md:text-4xl">
                James Mondal — Certifications
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
                Explore the qualifications, achievements, and certificate gallery for our head coach, crafted to maintain the same premium styling as the website.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex rounded-full border border-border bg-transparent px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
          <section className="space-y-8 rounded-3xl border border-border bg-card p-8 shadow-sm">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Trainer Profile</p>
              <h2 className="mt-3 text-2xl font-[var(--font-oswald)] font-bold uppercase tracking-wide text-foreground">
                James Mondal
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Head Coach with 15+ years of experience in strength, conditioning, and transformation coaching. These certificates reflect his professional training credentials and recognition across national fitness standards.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl bg-background p-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
                  Qualifications
                </h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>Diploma in Personal Training</li>
                  <li>REPS India Registered Professional</li>
                  <li>Skill India Certified Trainer</li>
                  <li>PD:Approval Accredited</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-background p-6">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
                  Achievements
                </h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>15+ years of professional training experience</li>
                  <li>Former professional athlete</li>
                  <li>1000+ client transformations</li>
                  <li>Expert in strength & sustainable fitness</li>
                </ul>
              </div>
            </div>

            <div className="rounded-3xl bg-background p-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">
                Certificate Highlights
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                Each certificate below showcases a verified achievement from James&apos; professional training journey.
              </p>
            </div>
          </section>

          <section className="space-y-8">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold uppercase tracking-wide text-foreground">
                Certificate Gallery
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {certificates.map((certificate) => (
                  <div key={certificate.src} className="overflow-hidden rounded-3xl border border-border bg-background">
                    <Image
                      src={certificate.src}
                      alt={certificate.title}
                      width={600}
                      height={780}
                      className="h-72 w-full object-contain object-center bg-background"
                    />
                    <div className="border-t border-border bg-card px-4 py-4">
                      <p className="text-sm font-semibold text-foreground">{certificate.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
