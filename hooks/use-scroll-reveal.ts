"use client"

import { useEffect, useRef } from "react"

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    )

    const items = Array.from(el.querySelectorAll(".scroll-reveal"))
    if (el.classList.contains("scroll-reveal")) {
      items.unshift(el)
    }
    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return ref
}
