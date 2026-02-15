"use client"

import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { use } from "react"
import { ArrowLeft, Calendar, MapPin } from "lucide-react"
import { useStore } from "@/lib/store"
import { SiteLayout } from "@/components/site-layout"

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { events } = useStore()
  const event = events.find((e) => e.id === id)
  if (!event) notFound()

  return (
    <SiteLayout>
      {/* Dark header area */}
      <section className="bg-[#0c0f14] px-6 pb-16 pt-36 md:px-12">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/eventos"
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-white/40 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Todos los eventos
          </Link>

          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
            <span className="border border-white/20 px-3 py-1 font-semibold text-white/70">
              {event.category}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-white md:text-5xl text-balance">
            {event.title}
          </h1>

          <div className="mt-6 flex flex-wrap gap-6 text-xs text-white/40">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {event.date}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {event.location}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 py-16 md:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="aspect-[16/9] overflow-hidden">
            <Image
              src={event.image}
              alt={event.title}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-12 max-w-prose">
            <p className="text-lg leading-[1.9] text-foreground/80">
              {event.description}
            </p>
            <p className="mt-6 text-lg leading-[1.9] text-foreground/80">
              Este evento esta dirigido a todos los adolescentes y jovenes de la
              Arquidiocesis de Toluca que desean profundizar en su fe y vivir la
              experiencia de la comunidad cristiana. Los participantes encontraran
              un espacio de reflexion, formacion y encuentro fraterno.
            </p>
            <p className="mt-6 text-lg leading-[1.9] text-foreground/80">
              Para inscribirte o recibir mas informacion, comunicate con la
              coordinacion de la Pastoral Juvenil de tu decanato o escribenos
              directamente a traves de nuestra pagina de contacto.
            </p>
          </div>

          <div className="mt-12">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center bg-foreground px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-foreground/90"
            >
              Inscribirme
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
