"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, Facebook } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#trainers", label: "Trainers" },
  
  { href: "#pricing", label: "Pricing" },
  { href: "#workflow", label: "Workflow" },
  { href: "#contact", label: "Contact" },
]

const socialLinks = [
  { href: "https://www.instagram.com/james_fitness_jf_2022?igsh=MWQxdzI5amRiY3JqdA==", icon: Instagram, label: "Instagram" },
  { href: "https://www.facebook.com/share/1DH6k7kZJb/", icon: Facebook, label: "Facebook" },
]

export function Footer() {
  return (
    <footer className="bg-background pt-16 md:pt-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="#home" className="mb-4 flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="James Fitness Logo"
                width={48}
                height={48}
                className="h-10 w-10 md:h-12 md:w-12"
              />
              <div className="flex flex-col leading-none">
                <span className="font-[var(--font-oswald)] text-lg font-bold uppercase tracking-wider text-foreground">
                  James
                </span>
                <span className="font-[var(--font-oswald)] text-xs font-medium uppercase tracking-widest text-primary">
                  Fitness
                </span>
              </div>
            </Link>
            <p className="mb-6 max-w-md text-muted-foreground">
              Transform your body, transform your life. Join James Fitness today and start your
              journey to a healthier, stronger you.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-[var(--font-oswald)] text-lg font-semibold uppercase tracking-wide text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-[var(--font-oswald)] text-lg font-semibold uppercase tracking-wide text-foreground">
              Contact
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>60/1, Nainan Para Ln, Nainan Para, </li>
              <li>Baranagar, West Bengal 700036</li>
              <li>7439110633</li>
              <li>jamesfitness2022@gmail.com</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border py-6 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} James Fitness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
