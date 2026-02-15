"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, X } from "lucide-react"
import { useStore, type Decanato } from "@/lib/store"

const EMPTY: Decanato = { name: "", parishes: [], coordinator: "", phone: "" }

export default function AdminDecanatos() {
  const { decanatos, addDecanato, updateDecanato, deleteDecanato } = useStore()
  const [editing, setEditing] = useState<{ data: Decanato; index: number } | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [parishInput, setParishInput] = useState("")

  const openNew = () => {
    setEditing({ data: { ...EMPTY }, index: -1 })
    setParishInput("")
    setIsNew(true)
  }
  const openEdit = (d: Decanato, i: number) => {
    setEditing({ data: { ...d, parishes: [...d.parishes] }, index: i })
    setParishInput(d.parishes.join(", "))
    setIsNew(false)
  }
  const handleSave = () => {
    if (!editing) return
    const data = { ...editing.data, parishes: parishInput.split(",").map((s) => s.trim()).filter(Boolean) }
    if (isNew) addDecanato(data); else updateDecanato(editing.index, data)
    setEditing(null)
  }

  return (
    <div className="px-6 py-8 md:px-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-white">Decanatos</h1>
          <p className="mt-1 text-sm text-white/40">{decanatos.length} decanatos</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] hover:bg-white/90">
          <Plus className="h-3.5 w-3.5" /> Nuevo decanato
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-white/[0.06]">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-white/[0.06] bg-white/[0.02]">
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Nombre</th>
            <th className="hidden px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 md:table-cell">Coordinador</th>
            <th className="hidden px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 lg:table-cell">Parroquias</th>
            <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Acciones</th>
          </tr></thead>
          <tbody>
            {decanatos.map((d, i) => (
              <tr key={i} className="border-b border-white/[0.04] last:border-0">
                <td className="px-4 py-3 font-medium text-white/80">{d.name}</td>
                <td className="hidden px-4 py-3 text-white/40 md:table-cell">{d.coordinator}</td>
                <td className="hidden px-4 py-3 text-white/40 lg:table-cell">{d.parishes.length} parroquias</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(d, i)} className="rounded p-1.5 text-white/30 hover:bg-white/[0.06] hover:text-white/60" aria-label="Editar"><Pencil className="h-3.5 w-3.5" /></button>
                    <button onClick={() => deleteDecanato(i)} className="rounded p-1.5 text-white/30 hover:bg-red-500/10 hover:text-red-400" aria-label="Eliminar"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-lg border border-white/[0.08] bg-[#12151c] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-white">{isNew ? "Nuevo decanato" : "Editar decanato"}</h2>
              <button onClick={() => setEditing(null)} className="text-white/30 hover:text-white/60"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Nombre</label>
                <input type="text" value={editing.data.name} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, name: e.target.value } })} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Coordinador</label>
                <input type="text" value={editing.data.coordinator} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, coordinator: e.target.value } })} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Telefono</label>
                <input type="text" value={editing.data.phone} onChange={(e) => setEditing({ ...editing, data: { ...editing.data, phone: e.target.value } })} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Parroquias (separadas por coma)</label>
                <textarea value={parishInput} onChange={(e) => setParishInput(e.target.value)} rows={2} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <button onClick={handleSave} className="mt-2 bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] hover:bg-white/90">{isNew ? "Crear decanato" : "Guardar cambios"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
