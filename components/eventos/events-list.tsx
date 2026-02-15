"use client"

import Image from "next/image"
import Link from "next/link"
import { Calendar, MapPin, ArrowRight } from "lucide-react"
import { useStore } from "@/lib/store"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function EventsList() {
  const ref = useScrollReveal<HTMLElement>()
  const { events } = useStore()

  return (
    <section ref={ref} className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2">
          {events.map((event, i) => (
            <Link
              key={event.id}
              href={`/eventos/${event.id}`}
              className={`scroll-reveal stagger-${i + 1} group`}
            >
              <div className="aspect-[16/9] overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5">
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
                  <span className="font-semibold text-accent">{event.category}</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <h3 className="mt-3 font-serif text-2xl font-bold text-foreground group-hover:text-accent transition-colors text-balance">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {event.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3 w-3" />
                    {event.location}
                  </span>
                </div>
                <div className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                  Ver detalles
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
