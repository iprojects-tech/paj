"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function CartView() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart()

  return (
    <section className="px-6 pb-24 pt-10 md:px-12">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/tienda"
          className="mb-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-white/70"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Seguir comprando
        </Link>

        <h1 className="font-serif text-4xl font-bold text-white">Carrito</h1>

        {items.length === 0 ? (
          <div className="mt-20 flex flex-col items-center text-center">
            <ShoppingBag className="mb-4 h-10 w-10 text-white/15" />
            <h2 className="font-serif text-2xl font-bold text-white">
              Tu carrito esta vacio
            </h2>
            <p className="mt-2 text-sm text-white/40">
              Explora nuestra tienda y encuentra articulos increibles.
            </p>
            <Link
              href="/tienda"
              className="mt-8 inline-flex items-center justify-center bg-white px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c0f14] transition-colors hover:bg-white/90"
            >
              Ir a la tienda
            </Link>
          </div>
        ) : (
          <div className="mt-10">
            <div className="flex flex-col divide-y divide-white/[0.06]">
              {items.map((item) => (
                <div key={item.id} className="flex gap-5 py-8 sm:gap-8">
                  <div className="h-24 w-20 shrink-0 overflow-hidden bg-white/5 sm:h-32 sm:w-24">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={200}
                      height={250}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-serif text-base font-bold text-white sm:text-lg">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-white/40">
                          ${item.price} MXN
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-white/30 transition-colors hover:text-red-400"
                        aria-label={`Eliminar ${item.name} del carrito`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="flex h-8 w-8 items-center justify-center border border-white/10 text-white transition-colors hover:bg-white/5"
                        aria-label="Disminuir cantidad"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="flex h-8 w-8 items-center justify-center border border-white/10 text-white transition-colors hover:bg-white/5"
                        aria-label="Aumentar cantidad"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-white/[0.08] pt-8">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  Total
                </span>
                <span className="font-serif text-2xl font-bold text-white">
                  ${totalPrice} MXN
                </span>
              </div>
              <Link
                href="/tienda/checkout"
                className="mt-8 flex w-full items-center justify-center gap-2 bg-white px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c0f14] transition-colors hover:bg-accent hover:text-white"
              >
                Proceder al pago
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
