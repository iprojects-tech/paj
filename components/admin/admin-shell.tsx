"use client"

import { useAdminAuth } from "@/lib/admin-auth"
import { AdminSidebar } from "./admin-sidebar"
import { AdminLogin } from "./admin-login"

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAdminAuth()

  if (!isAuthenticated) {
    return <AdminLogin />
  }

  return (
    <div className="flex min-h-screen bg-[#0c0f14] text-white">
      <AdminSidebar />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
