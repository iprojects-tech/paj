"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useStore } from "@/lib/store"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function BlogList() {
  const ref = useScrollReveal<HTMLElement>()
  const { blogPosts } = useStore()

  return (
    <section ref={ref} className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Featured post -- editorial split layout */}
        <Link
          href={`/blog/${blogPosts[0].id}`}
          className="scroll-reveal group mb-20 grid gap-10 lg:grid-cols-12"
        >
          <div className="aspect-[4/3] overflow-hidden lg:col-span-7">
            <Image
              src={blogPosts[0].image}
              alt={blogPosts[0].title}
              width={900}
              height={675}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
              <span className="font-semibold text-accent">{blogPosts[0].category}</span>
              <span className="h-px w-12 bg-border" />
              <span className="text-muted-foreground">{blogPosts[0].date}</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-snug text-foreground group-hover:text-accent transition-colors md:text-4xl text-balance">
              {blogPosts[0].title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {blogPosts[0].excerpt}
            </p>
            <span className="mt-3 text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
              Por {blogPosts[0].author}
            </span>
            <div className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
              Leer articulo
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>

        {/* Divider */}
        <div className="mb-16 h-px w-full bg-border" />

        {/* Other posts */}
        <div className="grid gap-10 md:grid-cols-2">
          {blogPosts.slice(1).map((post, i) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className={`scroll-reveal stagger-${i + 1} group`}
            >
              <div className="aspect-[3/2] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5">
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
                  <span className="font-semibold text-accent">{post.category}</span>
                  <span className="h-px flex-1 bg-border" />
                  <span className="text-muted-foreground">{post.date}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-foreground group-hover:text-accent transition-colors text-balance">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
                <span className="mt-2 inline-block text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
                  Por {post.author}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
