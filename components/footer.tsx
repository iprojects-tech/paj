"use client"

import Link from "next/link"
import { Instagram, Facebook } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const LINKS = [
  { label: "Eventos", href: "/eventos" },
  { label: "Blog", href: "/blog" },
  { label: "Recursos", href: "/recursos" },
  { label: "Decanatos", href: "/decanatos" },
  { label: "Contacto", href: "/contacto" },
  { label: "Tienda", href: "/tienda" },
]

export function Footer() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <footer ref={ref} className="bg-[#0c0f14] px-6 py-8 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 md:flex-row md:justify-between md:gap-4">
        {/* Logos */}
        <div className="flex shrink-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/paj-logo.png"
            alt="PAJ Toluca"
            className="h-11 w-auto"
          />
          <div className="h-4 w-px bg-white/10" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/arquidiocesis-logo.png"
            alt="Arquidiocesis de Toluca"
            className="h-10 w-auto"
          />
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/25 transition-colors hover:text-white/50"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Social + copyright */}
        <div className="flex shrink-0 items-center gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/20 transition-colors hover:text-white/50"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-white/20 transition-colors hover:text-white/50"
          >
            <Facebook className="h-5 w-5" />
          </a>
          <span className="hidden text-[10px] uppercase tracking-[0.12em] text-white/20 md:inline">
            &copy; 2026 PAJ Toluca
          </span>
        </div>
      </div>
    </footer>
  )
}