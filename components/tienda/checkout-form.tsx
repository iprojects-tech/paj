"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Check } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function CheckoutForm() {
  const { items, totalPrice, clearCart } = useCart()
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <section className="px-6 pb-24 pt-16 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-accent/30">
            <Check className="h-6 w-6 text-accent" />
          </div>
          <h1 className="font-serif text-4xl font-bold text-white">
            Pedido confirmado
          </h1>
          <p className="mt-4 text-base text-white/50">
            Gracias por tu compra. Recibiras un correo con los detalles de tu
            pedido.
          </p>
          <Link
            href="/tienda"
            className="mt-8 inline-flex items-center justify-center bg-white px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c0f14] transition-colors hover:bg-white/90"
          >
            Volver a la tienda
          </Link>
        </div>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className="px-6 pb-24 pt-16 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-serif text-4xl font-bold text-white">
            Carrito vacio
          </h1>
          <p className="mt-4 text-sm text-white/40">
            Agrega productos al carrito antes de proceder al checkout.
          </p>
          <Link
            href="/tienda"
            className="mt-6 inline-flex items-center justify-center bg-white px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c0f14] transition-colors hover:bg-white/90"
          >
            Ir a la tienda
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="px-6 pb-24 pt-10 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/tienda/carrito"
          className="mb-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-white/70"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al carrito
        </Link>

        <h1 className="font-serif text-4xl font-bold text-white">
          Checkout
        </h1>

        <div className="mt-12 grid gap-16 lg:grid-cols-5">
          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              clearCart()
              setSubmitted(true)
            }}
            className="flex flex-col gap-10 lg:col-span-3"
          >
            {/* Contact info */}
            <div>
              <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                Informacion de contacto
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ch-name"
                    className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="ch-name"
                    type="text"
                    required
                    className="border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ch-email"
                    className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30"
                  >
                    Correo electronico
                  </label>
                  <input
                    id="ch-email"
                    type="email"
                    required
                    className="border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label
                    htmlFor="ch-phone"
                    className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30"
                  >
                    Telefono
                  </label>
                  <input
                    id="ch-phone"
                    type="tel"
                    required
                    className="border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  />
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div>
              <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                Direccion de envio
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label
                    htmlFor="ch-address"
                    className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30"
                  >
                    Calle y numero
                  </label>
                  <input
                    id="ch-address"
                    type="text"
                    required
                    className="border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ch-city"
                    className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30"
                  >
                    Ciudad
                  </label>
                  <input
                    id="ch-city"
                    type="text"
                    required
                    className="border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="ch-zip"
                    className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30"
                  >
                    Codigo postal
                  </label>
                  <input
                    id="ch-zip"
                    type="text"
                    required
                    className="border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center bg-white px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c0f14] transition-colors hover:bg-accent hover:text-white"
            >
              Confirmar pedido &mdash; ${totalPrice} MXN
            </button>
          </form>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="border border-white/[0.08] bg-white/[0.03] p-6">
              <h2 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                Resumen del pedido
              </h2>
              <div className="flex flex-col divide-y divide-white/[0.06]">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 py-4 first:pt-0">
                    <div className="h-16 w-14 shrink-0 overflow-hidden bg-white/5">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={100}
                        height={120}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.15em] text-white/30">
                        Cantidad: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-white">
                      ${item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-white/[0.08] pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                    Total
                  </span>
                  <span className="font-serif text-xl font-bold text-white">
                    ${totalPrice} MXN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
