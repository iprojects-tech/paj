"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useStore } from "@/lib/store"
import { SectionHeader } from "@/components/section-header"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function BlogPreview() {
  const ref = useScrollReveal<HTMLElement>()
  const { blogPosts } = useStore()

  const featured = blogPosts[0]
  const rest = blogPosts.slice(1)

  return (
    <section ref={ref} className="bg-secondary px-6 py-32 md:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Actualidad"
          title="Voces de nuestra comunidad"
          subtitle="Reflexiones, testimonios y noticias de la pastoral juvenil."
        />

        {/* Grid -- all posts same size */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map((post, i) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className={`scroll-reveal stagger-${i + 1} group`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-background">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={450}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em]">
                  <span className="font-semibold text-accent">{post.category}</span>
                  <span className="text-muted-foreground">{post.date}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent text-balance lg:text-lg">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                  {post.excerpt}
                </p>
                <span className="mt-3 inline-block text-[10px] font-medium uppercase tracking-[0.15em] text-foreground/40">
                  Por {post.author}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="scroll-reveal mt-20 flex justify-center">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent"
          >
            <span className="h-px w-8 bg-foreground/20 transition-all duration-500 group-hover:w-14 group-hover:bg-accent" />
            Leer mas articulos
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
