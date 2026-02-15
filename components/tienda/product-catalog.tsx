"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingBag, Check } from "lucide-react"
import { useStore } from "@/lib/store"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { useCart } from "@/lib/cart-context"

const CATEGORIES = ["Todos", "Ropa", "Libros", "Articulos"]

function ProductCard({ product }: { product: { id: string; name: string; price: number; image: string; category: string; sizes: string[] } }) {
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "")
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem({
      id: product.sizes.length > 0 ? `${product.id}-${selectedSize}` : product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize || undefined,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="group">
      <Link href={`/tienda/${product.id}`}>
        <div className="aspect-[3/4] overflow-hidden bg-white/5">
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={800}
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="mt-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
          {product.category}
        </span>
        <Link href={`/tienda/${product.id}`}>
          <h3 className="mt-1.5 font-serif text-lg font-bold text-white transition-colors group-hover:text-accent">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-sm font-medium text-white/50">
          ${product.price} MXN
        </p>

        {/* Inline size selector */}
        {product.sizes.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex h-8 w-10 items-center justify-center text-[11px] font-medium transition-all ${
                  selectedSize === size
                    ? "bg-white text-[#0c0f14]"
                    : "border border-white/10 text-white/40 hover:border-white/25"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}

        {/* Add to cart */}
        <button
          onClick={handleAdd}
          className={`mt-3 flex w-full items-center justify-center gap-2 py-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] transition-all ${
            added
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-white/[0.04] text-white/50 hover:bg-white/[0.08] hover:text-white/80"
          }`}
        >
          {added ? (
            <>
              <Check className="h-3 w-3" />
              Agregado
            </>
          ) : (
            <>
              <ShoppingBag className="h-3 w-3" />
              Agregar al carrito
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export function ProductCatalog() {
  const ref = useScrollReveal<HTMLElement>()
  const [activeCategory, setActiveCategory] = useState("Todos")
  const { products } = useStore()

  const filtered =
    activeCategory === "Todos"
      ? products
      : products.filter((p) => p.category === activeCategory)

  return (
    <section ref={ref} className="border-t border-white/[0.06] px-6 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section label + category filters */}
        <div className="scroll-reveal mb-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/20">
              Catalogo
            </span>
            <div className="hidden h-px w-12 bg-white/[0.06] sm:block" />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-all ${
                  activeCategory === cat
                    ? "bg-white text-[#0c0f14]"
                    : "text-white/30 hover:text-white/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products grid */}
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <div key={product.id} className={`scroll-reveal stagger-${(i % 6) + 1}`}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
