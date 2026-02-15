"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingBag, ArrowLeft, Menu, X } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useState } from "react"

const STORE_LINKS = [
  { label: "Catalogo", href: "/tienda" },
  { label: "Carrito", href: "/tienda/carrito" },
]

export function TiendaNavbar() {
  const pathname = usePathname()
  const { items } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0c0f14]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        {/* Left: Back to site */}
        <Link
          href="/"
          className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/30 transition-colors hover:text-white/60"
        >
          <ArrowLeft className="h-3 w-3" />
          <span className="hidden sm:inline">Sitio principal</span>
        </Link>

        {/* Center: Logo + Store nav */}
        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-8">
          <Link href="/tienda" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/paj-logo.png"
              alt="PAJ Toluca"
              className="h-7 w-auto opacity-70"
            />
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40 sm:inline">
              Tienda
            </span>
          </Link>
        </div>

        {/* Right: Nav links + Cart + mobile menu */}
        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-5 md:flex">
            {STORE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[10px] uppercase tracking-[0.15em] transition-colors ${
                  pathname === link.href
                    ? "text-accent"
                    : "text-white/35 hover:text-white/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/tienda/carrito"
            className="relative text-white/40 transition-colors hover:text-white/70"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {totalItems > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent text-[8px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white/40 md:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/[0.06] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {STORE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-[11px] uppercase tracking-[0.15em] ${
                  pathname === link.href ? "text-accent" : "text-white/40"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 h-px bg-white/[0.06]" />
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-white/25"
            >
              <ArrowLeft className="h-3 w-3" />
              Volver al sitio
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
