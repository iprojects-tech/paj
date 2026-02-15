"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"

export function Hero() {
  const [scrollY, setScrollY] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) return

    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const parallaxY = scrollY * 0.4
  const logoScale = Math.max(0.5, 1 - scrollY * 0.0008)
  const logoOpacity = Math.max(0, 1 - scrollY * 0.002)
  const bgOpacity = Math.max(0.2, 1 - scrollY * 0.0012)
  const overlayOpacity = Math.min(0.85, 0.35 + scrollY * 0.0008)
  const frameOpacity = loaded ? 1 : 0

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden bg-[#0c0f14]">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          transform: `translate3d(0, ${parallaxY}px, 0)`,
          opacity: bgOpacity,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-poster.jpg"
          alt=""
          className="h-[120%] w-full object-cover"
        />
      </div>

      {/* Dark cinematic overlay */}
      <div
        className="absolute inset-0 bg-[#0c0f14]"
        style={{ opacity: overlayOpacity }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(12,15,20,0.8)_100%)]" />

      {/* Top-left editorial label */}
      <div
        className="absolute left-8 top-8 z-20 md:left-12 lg:left-14"
        style={{
          opacity: frameOpacity * logoOpacity,
          transition: "opacity 1s ease 0.8s",
        }}
      >
        <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-white/25">
          Pastoral de Adolescentes y Jovenes
        </span>
      </div>

      {/* Top-right edition marker */}
      <div
        className="absolute right-8 top-8 z-20 text-right md:right-12 lg:right-14"
        style={{
          opacity: frameOpacity * logoOpacity,
          transition: "opacity 1s ease 0.9s",
        }}
      >
        <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-white/25">
          Arquidiocesis de Toluca
        </span>
      </div>

      {/* Centered PAJ logo */}
      <div
        className="relative z-10 flex flex-col items-center px-6 will-change-transform"
        style={{
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/paj-logo.png"
          alt="PAJ Toluca"
          className="h-64 w-auto drop-shadow-2xl md:h-80 lg:h-96"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 1.4s ease 0.3s, transform 1.4s ease 0.3s",
          }}
        />
      </div>

      {/* Bottom bar: small Arquidiocesis seal + scroll indicator */}
      <div
        className="absolute bottom-0 left-0 right-0 z-20 flex items-end justify-between px-8 pb-8 md:px-12 lg:px-14"
        style={{ opacity: logoOpacity }}
      >
        {/* Arquidiocesis seal bottom-left */}
        <div
          style={{
            opacity: frameOpacity,
            transition: "opacity 1.2s ease 1s",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/arquidiocesis-logo.png"
            alt="Arquidiocesis de Toluca"
            className="h-10 w-10 opacity-20 md:h-12 md:w-12"
          />
        </div>

        {/* Center scroll indicator */}
        <div className="flex flex-col items-center gap-2">
          <span
            className="text-[9px] font-medium uppercase tracking-[0.35em] text-white/25"
            style={{
              opacity: loaded ? 1 : 0,
              transition: "opacity 1s ease 1.3s",
            }}
          >
            Descubre
          </span>
          <ChevronDown
            className="h-4 w-4 animate-bounce text-white/25"
            style={{
              opacity: loaded ? 1 : 0,
              transition: "opacity 1s ease 1.5s",
            }}
          />
        </div>

        {/* Bottom-right year */}
        <div
          style={{
            opacity: frameOpacity,
            transition: "opacity 1.2s ease 1.1s",
          }}
        >
          <span className="font-serif text-sm tracking-wide text-white/15">
            2026
          </span>
        </div>
      </div>
    </section>
  )
}
