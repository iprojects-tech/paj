"use client"

import { Calendar, FileText, BookOpen, MapPin, ShoppingBag, Users, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { useAdminAuth } from "@/lib/admin-auth"

export default function AdminDashboard() {
  const { events, blogPosts, resources, decanatos, products } = useStore()
  const { isSuperuser, users, currentUser } = useAdminAuth()

  const stats = [
    { label: "Eventos", value: events.length, icon: Calendar, href: "/admin/eventos", color: "bg-pink-500/10 text-pink-400" },
    { label: "Blog", value: blogPosts.length, icon: FileText, href: "/admin/blog", color: "bg-blue-500/10 text-blue-400" },
    { label: "Recursos", value: resources.length, icon: BookOpen, href: "/admin/recursos", color: "bg-emerald-500/10 text-emerald-400" },
    { label: "Decanatos", value: decanatos.length, icon: MapPin, href: "/admin/decanatos", color: "bg-amber-500/10 text-amber-400" },
    { label: "Productos", value: products.length, icon: ShoppingBag, href: "/admin/productos", color: "bg-violet-500/10 text-violet-400" },
    ...(isSuperuser ? [{ label: "Usuarios", value: users.length, icon: Users, href: "/admin/usuarios", color: "bg-cyan-500/10 text-cyan-400" }] : []),
  ]

  return (
    <div className="px-6 py-8 md:px-10">
      {/* Welcome header */}
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <h1 className="font-serif text-3xl font-bold text-white">
            {currentUser ? `Hola, ${currentUser.name.split(" ")[0]}` : "Dashboard"}
          </h1>
          {currentUser && (
            <span className={`inline-flex items-center px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.15em] ${
              isSuperuser
                ? "bg-cyan-500/10 text-cyan-400"
                : "bg-white/[0.06] text-white/40"
            }`}>
              {isSuperuser ? "Super" : "Admin"}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-white/35">
          Panel de administracion de la Pastoral de Adolescentes y Jovenes.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group flex flex-col gap-4 border border-white/[0.06] bg-white/[0.02] p-5 transition-colors hover:border-white/[0.12] hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-9 w-9 items-center justify-center ${stat.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-white/15 transition-transform group-hover:translate-x-1 group-hover:text-white/30" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.15em] text-white/25">
                  {stat.label}
                </p>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Quick links */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {/* Recent events */}
        <div className="border border-white/[0.06] bg-white/[0.02] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/30">
              Eventos recientes
            </h2>
            <Link href="/admin/eventos" className="text-[10px] uppercase tracking-[0.15em] text-accent/70 transition-colors hover:text-accent">
              Ver todos
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-white/[0.04]">
            {events.slice(0, 4).map((event) => (
              <div key={event.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-white/70">{event.title}</p>
                  <p className="mt-0.5 text-[11px] text-white/25">{event.date}</p>
                </div>
                <span className="text-[9px] uppercase tracking-[0.15em] text-accent/60">{event.category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent blog posts */}
        <div className="border border-white/[0.06] bg-white/[0.02] p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/30">
              Publicaciones recientes
            </h2>
            <Link href="/admin/blog" className="text-[10px] uppercase tracking-[0.15em] text-accent/70 transition-colors hover:text-accent">
              Ver todos
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-white/[0.04]">
            {blogPosts.slice(0, 4).map((post) => (
              <div key={post.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-white/70">{post.title}</p>
                  <p className="mt-0.5 text-[11px] text-white/25">{post.author} &mdash; {post.date}</p>
                </div>
                <span className="text-[9px] uppercase tracking-[0.15em] text-accent/60">{post.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
