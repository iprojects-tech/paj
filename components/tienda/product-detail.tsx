"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ShoppingBag, Check } from "lucide-react"
import { useCart } from "@/lib/cart-context"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  description: string
  sizes: string[]
}

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "")
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem({
      id: `${product.id}-${selectedSize}`,
      name: product.name + (selectedSize ? ` (${selectedSize})` : ""),
      price: product.price,
      image: product.image,
      size: selectedSize,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <section className="px-6 pb-24 pt-10 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/tienda"
          className="mb-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-white/70"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Tienda
        </Link>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="aspect-[4/5] overflow-hidden bg-white/5">
            <Image
              src={product.image}
              alt={product.name}
              width={800}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              {product.category}
            </span>
            <h1 className="mt-3 font-serif text-3xl font-bold text-white md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-white/80">
              ${product.price} MXN
            </p>

            <div className="mt-8 h-px bg-white/[0.08]" />

            <p className="mt-8 text-base leading-relaxed text-white/50">
              {product.description}
            </p>

            {/* Size selector */}
            {product.sizes.length > 0 && (
              <div className="mt-8">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  Talla
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`flex h-10 w-14 items-center justify-center border text-sm font-medium transition-colors ${
                        selectedSize === size
                          ? "border-white bg-white text-[#0c0f14]"
                          : "border-white/10 text-white/60 hover:border-white/30"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to cart */}
            <button
              onClick={handleAdd}
              className="mt-10 inline-flex items-center justify-center gap-2 bg-white px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c0f14] transition-all hover:bg-accent hover:text-white"
            >
              {added ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Agregado al carrito
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Agregar al carrito
                </>
              )}
            </button>

            <Link
              href="/tienda/carrito"
              className="mt-4 text-center text-[11px] font-medium uppercase tracking-[0.15em] text-white/30 transition-colors hover:text-white/60"
            >
              Ver carrito
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
