import { AdminAuthProvider } from "@/lib/admin-auth"
import { AdminShell } from "@/components/admin/admin-shell"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin | PAJ Toluca",
  description: "Panel de administracion de la Pastoral de Adolescentes y Jovenes.",
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminShell>{children}</AdminShell>
    </AdminAuthProvider>
  )
}
