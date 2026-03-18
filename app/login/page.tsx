"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Lock, Mail, Users } from "lucide-react"
import { BRAND_CONFIG } from "@/lib/config"
import { getEmployees, useAuthStore } from "@/lib/store"

export default function LoginPage() {
  const router = useRouter()
  const { setUser } = useAuthStore()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!email.trim() || !password.trim()) {
      setError("Por favor completa todos los campos")
      return
    }

    setLoading(true)
    
    // Simulación de login con roles basados en el email o datos existentes
    setTimeout(() => {
      const employees = getEmployees()
      const employee = employees.find(emp => emp.email.toLowerCase() === email.toLowerCase())
      
      let role: any = 'EMPLOYEE'
      let name = email.split("@")[0]

      if (email.toLowerCase() === 'admin@empresa.com') {
        role = 'ADMIN'
        name = 'Administrador'
      } else if (email.toLowerCase() === 'rh@empresa.com') {
        role = 'HR'
        name = 'Recursos Humanos'
      } else if (employee) {
        role = employee.role
        name = `${employee.firstName} ${employee.lastName}`
      }

      setUser({
        id: employee ? parseInt(employee.id.replace(/\D/g, '')) || Date.now() : Date.now(),
        email,
        role,
        name
      })

      setLoading(false)
      router.push("/dashboard")
    }, 800)
  }

  return (
    <div className="min-h-dvh flex bg-background">
      {/* Panel Izquierdo – Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-12 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #E3785E 0%, #d46847 50%, #c25a3b 100%)",
        }}
      >
        <div className="absolute top-[-80px] left-[-80px] w-64 h-64 rounded-full opacity-10 bg-primary-foreground" />
        <div className="absolute bottom-[-60px] right-[-60px] w-80 h-80 rounded-full opacity-10 bg-primary-foreground" />
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-md">
          <div className="mb-8">
            <Image
              src={BRAND_CONFIG.assets.logo}
              alt={`${BRAND_CONFIG.company.name} Logo`}
              width={80}
              height={80}
              className="h-20 object-contain rounded-xl shadow-lg bg-white p-2"
            />
          </div>

          <h1 className="text-primary-foreground text-3xl font-semibold tracking-tight text-balance">
              {BRAND_CONFIG.app.fullName}
            </h1>
            <p className="text-primary-foreground/80 text-base mt-4 leading-relaxed">
              {BRAND_CONFIG.app.description}
            </p>

          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {["Colaboradores", "Vacaciones", "Reportes"].map((feature) => (
              <span
                key={feature}
                className="px-4 py-2 rounded-full text-sm font-normal text-primary-foreground"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(6px)",
                }}
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Panel Derecho – Formulario */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-sm:max-w-xs max-w-sm">
          <div className="text-center mb-8">
            <h2 className="text-foreground text-2xl font-semibold tracking-tight">
              {BRAND_CONFIG.texts.login.title}
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              {BRAND_CONFIG.texts.login.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-foreground text-sm font-normal">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@empresa.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all outline-none"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-foreground text-sm font-normal">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all outline-none"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-destructive text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all disabled:opacity-60"
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
          </form>

          <p className="text-center text-muted-foreground text-xs mt-8">
            {BRAND_CONFIG.company.name} &middot; {BRAND_CONFIG.app.name}
          </p>
        </div>
      </div>
    </div>
  )
}