import Link from "next/link"

export function TiendaFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0c0f14] px-6 py-10 md:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/paj-logo.png"
            alt="PAJ Toluca"
            className="h-6 w-auto opacity-30"
          />
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/15">
            Tienda
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/tienda" className="text-[10px] uppercase tracking-[0.15em] text-white/20 transition-colors hover:text-white/40">
            Catalogo
          </Link>
          <Link href="/tienda/carrito" className="text-[10px] uppercase tracking-[0.15em] text-white/20 transition-colors hover:text-white/40">
            Carrito
          </Link>
          <Link href="/" className="text-[10px] uppercase tracking-[0.15em] text-white/20 transition-colors hover:text-white/40">
            Sitio principal
          </Link>
        </div>
        <span className="text-[9px] uppercase tracking-[0.15em] text-white/10">
          Todos los derechos reservados
        </span>
      </div>
    </footer>
  )
}
