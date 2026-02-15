"use client"

import Image from "next/image"
import Link from "next/link"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function CtaSection() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-32 md:px-12 lg:py-40">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/event-2.jpg"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0c0f14]/80" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="scroll-reveal">
          <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/25">
            Unete a la comunidad
          </span>

          <div className="mx-auto mt-10 max-w-3xl">
            <h2 className="font-serif text-3xl font-bold italic leading-[1.15] text-white md:text-5xl lg:text-6xl text-balance">
              {'"'}Camina con nosotros en la fe{'"'}
            </h2>
          </div>

          <div className="mx-auto mt-8 h-px w-16 bg-accent/50" />

          <p className="mx-auto mt-8 max-w-lg text-[15px] leading-relaxed text-white/40">
            La Pastoral de Adolescentes y Jovenes te invita a ser parte de una
            comunidad viva. Descubre tu llamado, crece en comunidad y transforma
            el mundo.
          </p>

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center bg-white px-10 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c0f14] transition-all hover:bg-accent hover:text-white"
            >
              Contactanos
            </Link>
            <Link
              href="/eventos"
              className="inline-flex items-center justify-center border border-white/20 px-10 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 transition-all hover:border-white/40 hover:text-white"
            >
              Ver eventos
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
