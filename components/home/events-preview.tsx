"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin, Calendar } from "lucide-react"
import { useStore } from "@/lib/store"
import { SectionHeader } from "@/components/section-header"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function EventsPreview() {
  const ref = useScrollReveal<HTMLElement>()
  const { events } = useStore()

  const featured = events[0]
  const rest = events.slice(1, 5)

  return (
    <section ref={ref} className="px-6 py-32 md:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Proximos Eventos"
          title="Donde la fe se hace encuentro"
          subtitle="Retiros, talleres y celebraciones que transforman la vida de nuestra comunidad juvenil."
        />

        {/* Asymmetric editorial grid */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Featured -- large immersive card */}
          <Link
            href={`/eventos/${featured.id}`}
            className="scroll-reveal stagger-1 group relative overflow-hidden lg:col-span-7"
          >
            <div className="aspect-[4/3] overflow-hidden bg-secondary">
              <Image
                src={featured.image}
                alt={featured.title}
                width={900}
                height={675}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </div>
            {/* Text overlay */}
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0c0f14]/90 via-[#0c0f14]/30 to-transparent p-7 md:p-10">
              <span className="mb-3 inline-block w-fit text-[10px] font-semibold uppercase tracking-[0.25em] text-accent">
                {featured.category}
              </span>
              <h3 className="max-w-md font-serif text-2xl font-bold leading-[1.15] text-white md:text-3xl lg:text-4xl text-balance">
                {featured.title}
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-5 text-[11px] text-white/50">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3 w-3" />
                  {featured.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3 w-3" />
                  {featured.location}
                </span>
              </div>
            </div>
          </Link>

          {/* Side stack -- refined list */}
          <div className="flex flex-col justify-center divide-y divide-border lg:col-span-5">
            {rest.map((event, i) => (
              <Link
                key={event.id}
                href={`/eventos/${event.id}`}
                className={`scroll-reveal stagger-${i + 2} group flex gap-5 py-6`}
              >
                <div className="h-[72px] w-[72px] flex-shrink-0 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    width={144}
                    height={144}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-col justify-center gap-1">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-accent">
                    {event.category}
                  </span>
                  <h3 className="font-serif text-[15px] font-bold leading-snug text-foreground transition-colors group-hover:text-accent text-balance">
                    {event.title}
                  </h3>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Calendar className="h-2.5 w-2.5" />
                    {event.date}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* View all link */}
        <div className="scroll-reveal mt-20 flex justify-center">
          <Link
            href="/eventos"
            className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent"
          >
            <span className="h-px w-8 bg-foreground/20 transition-all duration-500 group-hover:w-14 group-hover:bg-accent" />
            Ver todos los eventos
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
