"use client"

import { Phone, User } from "lucide-react"
import { useStore } from "@/lib/store"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function DecanatosDirectory() {
  const ref = useScrollReveal<HTMLElement>()
  const { decanatos } = useStore()

  return (
    <section ref={ref} className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col">
          {decanatos.map((dec, i) => (
            <div
              key={dec.name}
              className={`scroll-reveal stagger-${i + 1} border-b border-border py-12 first:pt-0 last:border-b-0`}
            >
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Number + name */}
                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      {dec.name}
                    </h3>
                  </div>
                </div>

                {/* Contact info */}
                <div className="lg:col-span-3">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-3.5 w-3.5 text-accent" />
                      <span className="font-medium text-foreground">{dec.coordinator}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-3.5 w-3.5 text-accent" />
                      <span>{dec.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Parishes */}
                <div className="lg:col-span-4">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/50">
                    Parroquias
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {dec.parishes.map((p) => (
                      <span
                        key={p}
                        className="border border-border px-3 py-1 text-xs text-foreground/70"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
