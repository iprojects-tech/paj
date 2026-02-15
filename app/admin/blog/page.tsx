"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, X } from "lucide-react"
import { useStore, type BlogPost } from "@/lib/store"

const EMPTY_POST: BlogPost = {
  id: "",
  title: "",
  excerpt: "",
  author: "",
  date: "",
  category: "",
  image: "/images/blog-1.jpg",
  content: "",
}

export default function AdminBlog() {
  const { blogPosts, addBlogPost, updateBlogPost, deleteBlogPost } = useStore()
  const [editing, setEditing] = useState<BlogPost | null>(null)
  const [isNew, setIsNew] = useState(false)

  const openNew = () => {
    setEditing({ ...EMPTY_POST, id: String(Date.now()) })
    setIsNew(true)
  }

  const openEdit = (p: BlogPost) => {
    setEditing({ ...p })
    setIsNew(false)
  }

  const handleSave = () => {
    if (!editing) return
    if (isNew) addBlogPost(editing)
    else updateBlogPost(editing.id, editing)
    setEditing(null)
  }

  const fields: { key: keyof BlogPost; label: string; textarea?: boolean }[] = [
    { key: "title", label: "Titulo" },
    { key: "author", label: "Autor" },
    { key: "date", label: "Fecha" },
    { key: "category", label: "Categoria" },
    { key: "image", label: "Imagen URL" },
    { key: "excerpt", label: "Extracto", textarea: true },
    { key: "content", label: "Contenido", textarea: true },
  ]

  return (
    <div className="px-6 py-8 md:px-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-white">Blog</h1>
          <p className="mt-1 text-sm text-white/40">{blogPosts.length} publicaciones</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] transition-colors hover:bg-white/90">
          <Plus className="h-3.5 w-3.5" />
          Nueva publicacion
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-white/[0.06]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.06] bg-white/[0.02]">
              <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Titulo</th>
              <th className="hidden px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 md:table-cell">Autor</th>
              <th className="hidden px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 lg:table-cell">Fecha</th>
              <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Categoria</th>
              <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {blogPosts.map((post) => (
              <tr key={post.id} className="border-b border-white/[0.04] last:border-0">
                <td className="px-4 py-3 font-medium text-white/80">{post.title}</td>
                <td className="hidden px-4 py-3 text-white/40 md:table-cell">{post.author}</td>
                <td className="hidden px-4 py-3 text-white/40 lg:table-cell">{post.date}</td>
                <td className="px-4 py-3"><span className="text-[9px] uppercase tracking-[0.15em] text-accent">{post.category}</span></td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(post)} className="rounded p-1.5 text-white/30 transition-colors hover:bg-white/[0.06] hover:text-white/60" aria-label="Editar"><Pencil className="h-3.5 w-3.5" /></button>
                    <button onClick={() => deleteBlogPost(post.id)} className="rounded p-1.5 text-white/30 transition-colors hover:bg-red-500/10 hover:text-red-400" aria-label="Eliminar"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-white/[0.08] bg-[#12151c] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-white">{isNew ? "Nueva publicacion" : "Editar publicacion"}</h2>
              <button onClick={() => setEditing(null)} className="text-white/30 hover:text-white/60"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex flex-col gap-4">
              {fields.map((f) => (
                <div key={f.key} className="flex flex-col gap-1">
                  <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">{f.label}</label>
                  {f.textarea ? (
                    <textarea value={String(editing[f.key])} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} rows={3} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
                  ) : (
                    <input type="text" value={String(editing[f.key])} onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
                  )}
                </div>
              ))}
              <button onClick={handleSave} className="mt-2 bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] hover:bg-white/90">{isNew ? "Crear publicacion" : "Guardar cambios"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
