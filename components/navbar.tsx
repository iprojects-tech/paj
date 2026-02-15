"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isHome = pathname === "/"
  // On home: completely hidden until scroll
  const hidden = isHome && !scrolled

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
        hidden
          ? "-translate-y-full opacity-0"
          : "translate-y-0 opacity-100 border-b border-white/[0.06] bg-[#0c0f14]/85 py-3 backdrop-blur-xl"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-center px-6 md:px-12">
        {/* Mobile toggle -- absolute left */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="absolute left-6 text-white/60 transition-colors hover:text-white lg:hidden"
          aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Desktop centered links */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-300",
                pathname === link.href
                  ? "text-accent"
                  : "text-white/50 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile: site name centered */}
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/70 lg:hidden">
          PAJ Toluca
        </span>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full border-b border-white/[0.06] bg-[#0c0f14]/95 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col px-6 py-4">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-4 border-b border-white/[0.04] py-4 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors",
                  pathname === link.href
                    ? "text-accent"
                    : "text-white/50 hover:text-white"
                )}
              >
                <span className="text-[9px] text-white/20 font-mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
