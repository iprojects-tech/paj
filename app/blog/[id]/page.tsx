"use client"

import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { use } from "react"
import { ArrowLeft } from "lucide-react"
import { useStore } from "@/lib/store"
import { SiteLayout } from "@/components/site-layout"

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { blogPosts } = useStore()
  const post = blogPosts.find((p) => p.id === id)
  if (!post) notFound()

  return (
    <SiteLayout>
      {/* Dark header */}
      <section className="bg-[#0c0f14] px-6 pb-16 pt-36 md:px-12">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-white/40 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Actualidad
          </Link>

          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
            <span className="font-semibold text-accent">{post.category}</span>
            <span className="h-px w-8 bg-white/[0.1]" />
            <span className="text-white/30">{post.date}</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-white md:text-5xl text-balance">
            {post.title}
          </h1>

          <span className="mt-5 inline-block text-[10px] font-medium uppercase tracking-[0.2em] text-white/30">
            Por {post.author}
          </span>
        </div>
      </section>

      {/* Article content */}
      <article className="px-6 py-16 md:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="aspect-[16/9] overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Pull quote */}
          <blockquote className="my-14 border-l-2 border-accent/40 pl-6 py-2">
            <p className="font-serif text-xl italic leading-relaxed text-foreground/70">
              {post.excerpt}
            </p>
          </blockquote>

          <div className="max-w-none">
            <p className="text-lg leading-[1.9] text-foreground/80">
              {post.content}
            </p>
            <p className="mt-8 text-lg leading-[1.9] text-foreground/80">
              Como comunidad pastoral, estamos comprometidos con acompanar a cada
              joven en su proceso de crecimiento espiritual. La fe no es un camino
              solitario; es una experiencia comunitaria que se nutre del
              encuentro, la oracion compartida y el servicio generoso hacia los
              demas.
            </p>
            <p className="mt-8 text-lg leading-[1.9] text-foreground/80">
              Te invitamos a compartir este articulo con tu comunidad parroquial y
              a seguir construyendo juntos esta Iglesia joven que suena con un
              mundo mejor.
            </p>
          </div>

          {/* Footer line */}
          <div className="mt-16 border-t border-border pt-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Publicado por{" "}
              <span className="font-medium text-foreground">{post.author}</span>{" "}
              &mdash; {post.date}
            </p>
          </div>
        </div>
      </article>
    </SiteLayout>
  )
}
