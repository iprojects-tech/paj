"use client"

import { useState } from "react"
import { Lock, Eye, EyeOff, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useAdminAuth } from "@/lib/admin-auth"

export function AdminLogin() {
  const { login } = useAdminAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(false)

    setTimeout(() => {
      const success = login(username, password)
      if (!success) {
        setError(true)
        setPassword("")
      }
      setLoading(false)
    }, 400)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0c0f14] px-6">
      {/* Background ambient element */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/paj-logo.png"
          alt=""
          className="h-[400px] w-auto"
        />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Back link */}
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-white/25 transition-colors hover:text-white/50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al sitio
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center border border-white/[0.08] bg-white/[0.03]">
            <Lock className="h-5 w-5 text-white/40" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white">
            Admin
          </h1>
          <p className="mt-2 text-sm text-white/30">
            Ingresa tus credenciales para acceder al panel.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30"
            >
              Usuario
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value)
                setError(false)
              }}
              placeholder="Nombre de usuario"
              className="w-full border-b border-white/10 bg-transparent pb-3 text-sm text-white outline-none transition-colors placeholder:text-white/15 focus:border-accent"
              autoFocus
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30"
            >
              Contrasena
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError(false)
                }}
                placeholder="Ingresa la contrasena"
                className={`w-full border-b bg-transparent pb-3 pr-10 text-sm text-white outline-none transition-colors placeholder:text-white/15 ${
                  error
                    ? "border-red-400/60 focus:border-red-400"
                    : "border-white/10 focus:border-accent"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-0 text-white/20 transition-colors hover:text-white/40"
                aria-label={showPassword ? "Ocultar contrasena" : "Mostrar contrasena"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {error && (
              <p className="mt-2 text-[11px] text-red-400/80">
                Credenciales incorrectas. Intenta de nuevo.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !username || !password}
            className="flex items-center justify-center bg-white px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c0f14] transition-all hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#0c0f14]/20 border-t-[#0c0f14]" />
                Verificando
              </span>
            ) : (
              "Acceder"
            )}
          </button>
        </form>

        {/* Hint */}
        <p className="mt-8 text-center text-[10px] text-white/15">
          Contacta al administrador si no tienes acceso.
        </p>
      </div>
    </div>
  )
}
