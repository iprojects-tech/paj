"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, X } from "lucide-react"
import { useStore, type Event } from "@/lib/store"

const EMPTY_EVENT: Event = {
  id: "",
  title: "",
  date: "",
  location: "",
  description: "",
  image: "/images/event-1.jpg",
  category: "",
}

export default function AdminEventos() {
  const { events, addEvent, updateEvent, deleteEvent } = useStore()
  const [editing, setEditing] = useState<Event | null>(null)
  const [isNew, setIsNew] = useState(false)

  const openNew = () => {
    setEditing({ ...EMPTY_EVENT, id: String(Date.now()) })
    setIsNew(true)
  }

  const openEdit = (e: Event) => {
    setEditing({ ...e })
    setIsNew(false)
  }

  const handleSave = () => {
    if (!editing) return
    if (isNew) {
      addEvent(editing)
    } else {
      updateEvent(editing.id, editing)
    }
    setEditing(null)
  }

  return (
    <div className="px-6 py-8 md:px-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-white">Eventos</h1>
          <p className="mt-1 text-sm text-white/40">{events.length} eventos registrados</p>
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] transition-colors hover:bg-white/90"
        >
          <Plus className="h-3.5 w-3.5" />
          Nuevo evento
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-white/[0.06]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.06] bg-white/[0.02]">
              <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Titulo</th>
              <th className="hidden px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 md:table-cell">Fecha</th>
              <th className="hidden px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 lg:table-cell">Lugar</th>
              <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Categoria</th>
              <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id} className="border-b border-white/[0.04] last:border-0">
                <td className="px-4 py-3 font-medium text-white/80">{event.title}</td>
                <td className="hidden px-4 py-3 text-white/40 md:table-cell">{event.date}</td>
                <td className="hidden px-4 py-3 text-white/40 lg:table-cell">{event.location}</td>
                <td className="px-4 py-3">
                  <span className="text-[9px] uppercase tracking-[0.15em] text-accent">{event.category}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(event)} className="rounded p-1.5 text-white/30 transition-colors hover:bg-white/[0.06] hover:text-white/60" aria-label="Editar">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => deleteEvent(event.id)} className="rounded p-1.5 text-white/30 transition-colors hover:bg-red-500/10 hover:text-red-400" aria-label="Eliminar">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-lg border border-white/[0.08] bg-[#12151c] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-white">
                {isNew ? "Nuevo evento" : "Editar evento"}
              </h2>
              <button onClick={() => setEditing(null)} className="text-white/30 hover:text-white/60">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              {(["title", "date", "location", "category", "description", "image"] as const).map((field) => (
                <div key={field} className="flex flex-col gap-1">
                  <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">
                    {field === "title" ? "Titulo" : field === "date" ? "Fecha" : field === "location" ? "Lugar" : field === "category" ? "Categoria" : field === "description" ? "Descripcion" : "Imagen URL"}
                  </label>
                  {field === "description" ? (
                    <textarea
                      value={editing[field]}
                      onChange={(e) => setEditing({ ...editing, [field]: e.target.value })}
                      rows={3}
                      className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none transition-colors focus:border-accent"
                    />
                  ) : (
                    <input
                      type="text"
                      value={editing[field]}
                      onChange={(e) => setEditing({ ...editing, [field]: e.target.value })}
                      className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none transition-colors focus:border-accent"
                    />
                  )}
                </div>
              ))}
              <button
                onClick={handleSave}
                className="mt-2 bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] transition-colors hover:bg-white/90"
              >
                {isNew ? "Crear evento" : "Guardar cambios"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
