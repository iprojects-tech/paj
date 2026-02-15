"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, X, Shield, ShieldCheck } from "lucide-react"
import { useAdminAuth, type AdminUser, type UserRole } from "@/lib/admin-auth"
import { useRouter } from "next/navigation"

export default function AdminUsuariosPage() {
  const { users, addUser, updateUser, deleteUser, isSuperuser } = useAdminAuth()
  const router = useRouter()
  const [editing, setEditing] = useState<AdminUser | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  // Gate: only superuser
  if (!isSuperuser) {
    router.push("/admin")
    return null
  }

  function openNew() {
    setEditing({
      id: "",
      username: "",
      password: "",
      name: "",
      role: "admin",
    })
    setIsNew(true)
  }

  function openEdit(user: AdminUser) {
    setEditing({ ...user })
    setIsNew(false)
  }

  function handleSave() {
    if (!editing) return
    if (!editing.username.trim() || !editing.name.trim()) return
    if (isNew) {
      if (!editing.password.trim()) return
      addUser({
        username: editing.username,
        password: editing.password,
        name: editing.name,
        role: editing.role,
      })
    } else {
      const data: Partial<Omit<AdminUser, "id">> = {
        username: editing.username,
        name: editing.name,
        role: editing.role,
      }
      if (editing.password.trim()) {
        data.password = editing.password
      }
      updateUser(editing.id, data)
    }
    setEditing(null)
  }

  function handleDelete(id: string) {
    deleteUser(id)
    setConfirmDelete(null)
  }

  return (
    <div className="px-6 py-8 md:px-10">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-white">Usuarios</h1>
          <p className="mt-1 text-sm text-white/40">
            Gestion de usuarios del panel de administracion.
          </p>
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] transition-colors hover:bg-white/90"
        >
          <Plus className="h-3.5 w-3.5" />
          Nuevo usuario
        </button>
      </div>

      {/* Users table */}
      <div className="overflow-x-auto rounded-lg border border-white/[0.06]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.06] bg-white/[0.02]">
              <th className="px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                Nombre
              </th>
              <th className="px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                Usuario
              </th>
              <th className="hidden px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 md:table-cell">
                Rol
              </th>
              <th className="px-5 py-3.5 text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {users.map((user) => (
              <tr
                key={user.id}
                className="transition-colors hover:bg-white/[0.02]"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold ${
                        user.role === "superuser"
                          ? "bg-amber-500/15 text-amber-400"
                          : "bg-white/[0.06] text-white/50"
                      }`}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-white/80">{user.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-white/50">{user.username}</td>
                <td className="hidden px-5 py-4 md:table-cell">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] ${
                      user.role === "superuser"
                        ? "text-amber-400"
                        : "text-white/40"
                    }`}
                  >
                    {user.role === "superuser" ? (
                      <ShieldCheck className="h-3 w-3" />
                    ) : (
                      <Shield className="h-3 w-3" />
                    )}
                    {user.role === "superuser" ? "Superusuario" : "Admin"}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => openEdit(user)}
                      className="flex h-7 w-7 items-center justify-center text-white/25 transition-colors hover:text-white/60"
                      aria-label={`Editar ${user.name}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    {user.id !== "1" && (
                      <button
                        onClick={() => setConfirmDelete(user.id)}
                        className="flex h-7 w-7 items-center justify-center text-white/25 transition-colors hover:text-red-400/70"
                        aria-label={`Eliminar ${user.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete confirmation */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-sm rounded-lg border border-white/[0.08] bg-[#12151c] p-6">
            <h3 className="font-serif text-lg font-bold text-white">
              Eliminar usuario
            </h3>
            <p className="mt-2 text-sm text-white/40">
              Esta seguro que desea eliminar este usuario? Esta accion no se
              puede deshacer.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-white/70"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="bg-red-500/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-red-400 transition-colors hover:bg-red-500/30"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit / New modal */}
      {editing && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg border border-white/[0.08] bg-[#12151c] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold text-white">
                {isNew ? "Nuevo usuario" : "Editar usuario"}
              </h2>
              <button
                onClick={() => setEditing(null)}
                className="text-white/30 hover:text-white/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  Nombre completo
                </label>
                <input
                  type="text"
                  value={editing.name}
                  onChange={(e) =>
                    setEditing({ ...editing, name: e.target.value })
                  }
                  className="w-full border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  placeholder="Ej: Juan Perez"
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  Nombre de usuario
                </label>
                <input
                  type="text"
                  value={editing.username}
                  onChange={(e) =>
                    setEditing({ ...editing, username: e.target.value })
                  }
                  className="w-full border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  placeholder="Ej: juanperez"
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  {isNew ? "Contrasena" : "Nueva contrasena (dejar vacio para mantener)"}
                </label>
                <input
                  type="text"
                  value={editing.password}
                  onChange={(e) =>
                    setEditing({ ...editing, password: e.target.value })
                  }
                  className="w-full border-b border-white/10 bg-transparent pb-2.5 text-sm text-white outline-none transition-colors focus:border-accent placeholder:text-white/20"
                  placeholder={isNew ? "Ingresa una contrasena" : "Dejar vacio para no cambiar"}
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                  Rol
                </label>
                <div className="flex gap-3">
                  {(["admin", "superuser"] as UserRole[]).map((role) => (
                    <button
                      key={role}
                      onClick={() => setEditing({ ...editing, role })}
                      className={`flex items-center gap-2 rounded-md border px-4 py-2.5 text-[11px] font-medium transition-colors ${
                        editing.role === role
                          ? role === "superuser"
                            ? "border-amber-400/30 bg-amber-400/10 text-amber-400"
                            : "border-white/20 bg-white/[0.08] text-white"
                          : "border-white/[0.06] text-white/30 hover:border-white/10"
                      }`}
                    >
                      {role === "superuser" ? (
                        <ShieldCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Shield className="h-3.5 w-3.5" />
                      )}
                      {role === "superuser" ? "Superusuario" : "Administrador"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => setEditing(null)}
                className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-white/70"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0c0f14] transition-colors hover:bg-white/90"
              >
                {isNew ? "Crear" : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
