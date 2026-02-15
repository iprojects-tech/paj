"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, X } from "lucide-react"
import { useStore, type Product } from "@/lib/store"

const EMPTY: Product = { id: "", name: "", price: 0, image: "/images/product-1.jpg", category: "", description: "", sizes: [] }

export default function AdminProductos() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore()
  const [editing, setEditing] = useState<Product | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [sizesInput, setSizesInput] = useState("")

  const openNew = () => { setEditing({ ...EMPTY, id: String(Date.now()) }); setSizesInput(""); setIsNew(true) }
  const openEdit = (p: Product) => { setEditing({ ...p }); setSizesInput(p.sizes.join(", ")); setIsNew(false) }
  const handleSave = () => {
    if (!editing) return
    const data = { ...editing, sizes: sizesInput.split(",").map((s) => s.trim()).filter(Boolean) }
    if (isNew) addProduct(data); else updateProduct(data.id, data)
    setEditing(null)
  }

  return (
    <div className="px-6 py-8 md:px-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-white">Productos</h1>
          <p className="mt-1 text-sm text-white/40">{products.length} productos</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] hover:bg-white/90">
          <Plus className="h-3.5 w-3.5" /> Nuevo producto
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-white/[0.06]">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-white/[0.06] bg-white/[0.02]">
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Producto</th>
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Precio</th>
            <th className="hidden px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 md:table-cell">Categoria</th>
            <th className="hidden px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 lg:table-cell">Tallas</th>
            <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Acciones</th>
          </tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-white/[0.04] last:border-0">
                <td className="px-4 py-3 font-medium text-white/80">{p.name}</td>
                <td className="px-4 py-3 text-white/60">${p.price} MXN</td>
                <td className="hidden px-4 py-3 md:table-cell"><span className="text-[9px] uppercase tracking-[0.15em] text-accent">{p.category}</span></td>
                <td className="hidden px-4 py-3 text-white/40 lg:table-cell">{p.sizes.length > 0 ? p.sizes.join(", ") : "N/A"}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => openEdit(p)} className="rounded p-1.5 text-white/30 hover:bg-white/[0.06] hover:text-white/60" aria-label="Editar"><Pencil className="h-3.5 w-3.5" /></button>
                    <button onClick={() => deleteProduct(p.id)} className="rounded p-1.5 text-white/30 hover:bg-red-500/10 hover:text-red-400" aria-label="Eliminar"><Trash2 className="h-3.5 w-3.5" /></button>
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
              <h2 className="font-serif text-xl font-bold text-white">{isNew ? "Nuevo producto" : "Editar producto"}</h2>
              <button onClick={() => setEditing(null)} className="text-white/30 hover:text-white/60"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Nombre</label>
                <input type="text" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Precio (MXN)</label>
                <input type="number" value={editing.price} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Categoria</label>
                <input type="text" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Imagen URL</label>
                <input type="text" value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Tallas (separadas por coma, dejar vacio si N/A)</label>
                <input type="text" value={sizesInput} onChange={(e) => setSizesInput(e.target.value)} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/30">Descripcion</label>
                <textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={3} className="rounded border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-accent" />
              </div>
              <button onClick={handleSave} className="mt-2 bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] hover:bg-white/90">{isNew ? "Crear producto" : "Guardar cambios"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
