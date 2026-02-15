"use client"

import { FileText, Music, Users, BookOpen, Video, Heart, Download } from "lucide-react"
import { useStore } from "@/lib/store"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const ICON_MAP: Record<string, React.ElementType> = {
  "file-text": FileText,
  music: Music,
  users: Users,
  "book-open": BookOpen,
  video: Video,
  heart: Heart,
}

export function ResourcesList() {
  const ref = useScrollReveal<HTMLElement>()
  const { resources } = useStore()

  return (
    <section ref={ref} className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, i) => {
            const Icon = ICON_MAP[resource.icon] || FileText
            return (
              <div
                key={resource.id}
                className={`scroll-reveal stagger-${i + 1} group flex flex-col bg-background p-8 transition-colors hover:bg-secondary`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="h-4 w-4 text-accent" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {resource.type}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">
                  {resource.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {resource.description}
                </p>
                <button className="mt-6 inline-flex items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.15em] text-accent transition-colors hover:text-accent/80">
                  <Download className="h-3.5 w-3.5" />
                  Descargar
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
