import { CartProvider } from "@/lib/cart-context"
import { TiendaNavbar } from "@/components/tienda/tienda-navbar"
import { TiendaFooter } from "@/components/tienda/tienda-footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tienda PAJ Toluca",
  description: "Articulos oficiales de la Pastoral de Adolescentes y Jovenes de Toluca.",
}

export default function TiendaLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[#0c0f14] text-white">
        <TiendaNavbar />
        <main className="flex-1">{children}</main>
        <TiendaFooter />
      </div>
    </CartProvider>
  )
}
