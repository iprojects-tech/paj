"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Calendar,
  FileText,
  BookOpen,
  MapPin,
  ShoppingBag,
  Users,
  ArrowLeft,
  LogOut,
  Menu,
  X,
} from "lucide-react"
import { useState } from "react"
import { useAdminAuth } from "@/lib/admin-auth"

const ADMIN_LINKS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Eventos", href: "/admin/eventos", icon: Calendar },
  { label: "Blog", href: "/admin/blog", icon: FileText },
  { label: "Recursos", href: "/admin/recursos", icon: BookOpen },
  { label: "Decanatos", href: "/admin/decanatos", icon: MapPin },
  { label: "Productos", href: "/admin/productos", icon: ShoppingBag },
]

const SUPER_LINKS = [
  { label: "Usuarios", href: "/admin/usuarios", icon: Users },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { logout, isSuperuser, currentUser } = useAdminAuth()

  const links = isSuperuser ? [...ADMIN_LINKS, ...SUPER_LINKS] : ADMIN_LINKS

  return (
    <>
      {/* Mobile toggle bar */}
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-white/[0.06] bg-[#0a0c10] px-4 py-3 lg:hidden">
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
          Admin PAJ
        </span>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white/50"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-white/[0.06] bg-[#0a0c10] transition-transform duration-300 lg:sticky lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo area */}
        <div className="flex items-center gap-3 px-5 py-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/paj-logo.png"
            alt="PAJ Toluca"
            className="h-7 w-auto opacity-70"
          />
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">
            Admin
          </span>
        </div>

        <div className="h-px bg-white/[0.06]" />

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4">
          <ul className="flex flex-col gap-1">
            {links.map((link) => {
              const Icon = link.icon
              const isActive =
                link.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[12px] font-medium tracking-wide transition-colors ${
                      isActive
                        ? "bg-white/[0.08] text-white"
                        : "text-white/40 hover:bg-white/[0.04] hover:text-white/70"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="h-px bg-white/[0.06]" />

        {/* Current user */}
        {currentUser && (
          <div className="px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center bg-white/[0.06] text-[11px] font-bold text-white/50">
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-[11px] font-medium text-white/60">{currentUser.name}</p>
                <p className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${
                  isSuperuser ? "text-cyan-400/60" : "text-white/20"
                }`}>
                  {currentUser.role === "superuser" ? "Superusuario" : "Administrador"}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="h-px bg-white/[0.06]" />

        {/* Bottom actions */}
        <div className="flex flex-col gap-1 px-3 py-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-[12px] font-medium tracking-wide text-white/25 transition-colors hover:text-white/50"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al sitio
          </Link>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[12px] font-medium tracking-wide text-red-400/40 transition-colors hover:bg-red-500/5 hover:text-red-400/70"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesion
          </button>
        </div>
      </aside>
    </>
  )
}
