"use client"

import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { ProductCatalog } from "@/components/tienda/product-catalog"

const CATEGORY_IMAGES: Record<string, string> = {
  Ropa: "/images/product-1.jpg",
  Libros: "/images/product-2.jpg",
  Articulos: "/images/product-3.jpg",
}

export default function TiendaPage() {
  const { products } = useStore()
  const featured = products.slice(0, 2)

  return (
    <>
      {/* Hero */}
      <header className="px-6 pb-16 pt-16 md:px-12 md:pb-20 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/20">
                Coleccion 2026
              </span>
              <h1 className="mt-4 font-serif text-5xl font-bold leading-[1.05] text-white md:text-6xl lg:text-7xl text-balance">
                Tienda PAJ
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/35">
                Articulos oficiales de la Pastoral de Adolescentes y Jovenes.
                Cada compra apoya nuestra mision pastoral.
              </p>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/15 lg:pb-2">
              {products.length} articulos
            </p>
          </div>
        </div>
      </header>

      {/* Featured Products */}
      {featured.length >= 2 && (
        <section className="border-t border-white/[0.06] px-6 py-20 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex items-center gap-5">
              <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/20">
                Destacados
              </span>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {featured.map((product) => (
                <Link
                  key={product.id}
                  href={`/tienda/${product.id}`}
                  className="group"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-white/5">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={700}
                      height={933}
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                        {product.category}
                      </span>
                      <h3 className="mt-1.5 font-serif text-xl font-bold text-white transition-colors group-hover:text-accent md:text-2xl">
                        {product.name}
                      </h3>
                    </div>
                    <span className="mt-1 text-sm font-medium text-white/50">
                      ${product.price} MXN
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Full catalog with filters */}
      <ProductCatalog />

      {/* Shop by Category */}
      <section className="border-t border-white/[0.06] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-5">
            <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/20">
              Compra por Categoria
            </span>
            <div className="h-px flex-1 bg-white/[0.06]" />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {Object.entries(CATEGORY_IMAGES).map(([cat, img]) => (
              <Link
                key={cat}
                href={`/tienda?cat=${cat}`}
                className="group relative aspect-[3/4] overflow-hidden sm:aspect-[4/5]"
              >
                <Image
                  src={img}
                  alt={cat}
                  fill
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0c0f14]/50 transition-colors group-hover:bg-[#0c0f14]/40" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <h3 className="font-serif text-2xl font-bold text-white md:text-3xl">
                    {cat}
                  </h3>
                  <span className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/40">
                    {products.filter((p) => p.category === cat).length} articulos
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
