"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react"

export type UserRole = "superuser" | "admin"

export interface AdminUser {
  id: string
  username: string
  password: string
  name: string
  role: UserRole
}

interface AdminAuth {
  isAuthenticated: boolean
  currentUser: AdminUser | null
  users: AdminUser[]
  login: (username: string, password: string) => boolean
  logout: () => void
  addUser: (user: Omit<AdminUser, "id">) => void
  updateUser: (id: string, data: Partial<Omit<AdminUser, "id">>) => void
  deleteUser: (id: string) => void
  isSuperuser: boolean
}

const AdminAuthContext = createContext<AdminAuth | null>(null)

const AUTH_KEY = "paj-admin-auth"
const USERS_KEY = "paj-admin-users"

const DEFAULT_USERS: AdminUser[] = [
  {
    id: "1",
    username: "super",
    password: "paj2026super",
    name: "Superusuario",
    role: "superuser",
  },
  {
    id: "2",
    username: "admin",
    password: "paj2026admin",
    name: "Administrador",
    role: "admin",
  },
]

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null)
  const [users, setUsers] = useState<AdminUser[]>(DEFAULT_USERS)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const savedUsers = localStorage.getItem(USERS_KEY)
      if (savedUsers) setUsers(JSON.parse(savedUsers))

      const savedAuth = sessionStorage.getItem(AUTH_KEY)
      if (savedAuth) {
        const parsed = JSON.parse(savedAuth)
        const allUsers = savedUsers ? JSON.parse(savedUsers) : DEFAULT_USERS
        const user = allUsers.find((u: AdminUser) => u.id === parsed.userId)
        if (user) setCurrentUser(user)
      }
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(USERS_KEY, JSON.stringify(users))
      } catch {}
    }
  }, [users, hydrated])

  function login(username: string, password: string): boolean {
    const user = users.find(
      (u) => u.username === username && u.password === password
    )
    if (user) {
      setCurrentUser(user)
      try {
        sessionStorage.setItem(AUTH_KEY, JSON.stringify({ userId: user.id }))
      } catch {}
      return true
    }
    return false
  }

  function logout() {
    setCurrentUser(null)
    try {
      sessionStorage.removeItem(AUTH_KEY)
    } catch {}
  }

  function addUser(data: Omit<AdminUser, "id">) {
    setUsers((prev) => [
      ...prev,
      { ...data, id: Date.now().toString() },
    ])
  }

  function updateUser(id: string, data: Partial<Omit<AdminUser, "id">>) {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...data } : u))
    )
  }

  function deleteUser(id: string) {
    if (id === "1") return // Cannot delete superuser
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }

  if (!hydrated) return null

  return (
    <AdminAuthContext.Provider
      value={{
        isAuthenticated: !!currentUser,
        currentUser,
        users,
        login,
        logout,
        addUser,
        updateUser,
        deleteUser,
        isSuperuser: currentUser?.role === "superuser",
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider")
  return ctx
}
