"use client"

import { useState } from "react"
import { Send, MapPin, Phone, Mail } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function ContactForm() {
  const ref = useScrollReveal<HTMLElement>()
  const [submitted, setSubmitted] = useState(false)

  return (
    <section ref={ref} className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Contact info */}
          <div className="scroll-reveal">
            <span className="text-[10px] font-mono tracking-[0.3em] text-muted-foreground/50 uppercase">
              Informacion
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground">
              Preguntanos lo que sea
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Ya sea que quieras unirte a un grupo juvenil, organizar un evento
              en tu parroquia o simplemente conocer mas sobre la pastoral, estamos
              aqui para ayudarte.
            </p>

            <div className="mt-10 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-secondary">
                  <MapPin className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">Direccion</h3>
                  <p className="text-sm text-muted-foreground">Arquidiocesis de Toluca, Toluca de Lerdo, Edo. de Mexico</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-secondary">
                  <Phone className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">Telefono</h3>
                  <p className="text-sm text-muted-foreground">+52 722 000 0000</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-secondary">
                  <Mail className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">Correo electronico</h3>
                  <p className="text-sm text-muted-foreground">paj@arquidiocesistoluca.org</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="scroll-reveal stagger-2">
            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-sm border border-border bg-card p-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  <Send className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-card-foreground">Mensaje enviado</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Gracias por escribirnos. Te responderemos a la brevedad.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="flex flex-col gap-6 rounded-sm border border-border bg-card p-8"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="first-name" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Nombre
                    </label>
                    <input
                      id="first-name"
                      type="text"
                      required
                      className="border-b-2 border-border bg-transparent pb-2 text-sm text-foreground outline-none transition-colors focus:border-accent placeholder:text-muted-foreground/50"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="last-name" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Apellido
                    </label>
                    <input
                      id="last-name"
                      type="text"
                      required
                      className="border-b-2 border-border bg-transparent pb-2 text-sm text-foreground outline-none transition-colors focus:border-accent placeholder:text-muted-foreground/50"
                      placeholder="Tu apellido"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Correo electronico
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="border-b-2 border-border bg-transparent pb-2 text-sm text-foreground outline-none transition-colors focus:border-accent placeholder:text-muted-foreground/50"
                    placeholder="correo@ejemplo.com"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Asunto
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    className="border-b-2 border-border bg-transparent pb-2 text-sm text-foreground outline-none transition-colors focus:border-accent placeholder:text-muted-foreground/50"
                    placeholder="Motivo de tu mensaje"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="border-b-2 border-border bg-transparent pb-2 text-sm text-foreground outline-none transition-colors focus:border-accent resize-none placeholder:text-muted-foreground/50"
                    placeholder="Escribe tu mensaje aqui..."
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-foreground px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-foreground/90"
                >
                  <Send className="h-3.5 w-3.5" />
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
