"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function MissionStrip() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#0c0f14] px-6 py-20 md:px-12 md:py-24">
      {/* PAJ logo -- ambient watermark */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.10]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/paj-logo.png"
          alt=""
          className="h-[400px] w-auto md:h-[500px]"
        />
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* Centered layout */}
        <div className="flex flex-col items-center text-center">
          <span className="scroll-reveal stagger-1 text-[10px] font-medium uppercase tracking-[0.35em] text-white/20">
            Nuestra Mision
          </span>

          <h2 className="scroll-reveal stagger-2 mt-8 max-w-3xl font-serif text-3xl font-bold italic leading-[1.2] text-white/80 md:text-4xl lg:text-5xl text-balance">
            {'"'}Acompanando a la juventud en su camino de fe{'"'}
          </h2>

          <div className="scroll-reveal stagger-3 mx-auto mt-8 h-px w-16 bg-accent/40" />

          <p className="scroll-reveal stagger-4 mt-8 max-w-2xl text-[15px] leading-[2] text-white/35">
            La Pastoral de Adolescentes y Jovenes de la Arquidiocesis de Toluca
            acompana a la juventud en su camino de fe. Somos una comunidad que
            cree en el potencial transformador de los jovenes y los invita a
            descubrir su vocacion al servicio de la Iglesia y del mundo.
          </p>

          <cite className="scroll-reveal stagger-5 mt-8 block text-[10px] font-medium uppercase tracking-[0.3em] text-white/15 not-italic">
            &mdash; Papa Francisco
          </cite>
        </div>
      </div>
    </section>
  )
}
