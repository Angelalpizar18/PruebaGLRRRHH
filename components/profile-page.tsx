"use client"

import { User, Mail, Shield, Building, LogOut } from "lucide-react"
import { BRAND_CONFIG } from "@/lib/config"

interface ProfilePageProps {
  userEmail: string
  onLogout: () => void
}

export function ProfilePage({ userEmail, onLogout }: ProfilePageProps) {
  const userName = userEmail.split("@")[0].replace(/[._-]/g, " ")
  const initials = userName
    .split(" ")
    .map((p) => p[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("")

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h2 className="text-foreground text-2xl font-semibold tracking-tight mb-8">
        {BRAND_CONFIG.texts.profile.title}
      </h2>

      {/* Profile card */}
      <div className="rounded-lg border border-border bg-card p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-primary-foreground font-semibold text-2xl bg-primary shrink-0">
            {initials || "U"}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-foreground text-xl font-semibold capitalize">
              {userName}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              Administrador de Recursos Humanos
            </p>
          </div>
        </div>

        {/* Info rows */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-background">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-muted-foreground text-xs">Correo electrónico</p>
              <p className="text-foreground text-sm font-medium truncate">{userEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-lg bg-background">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-muted-foreground text-xs">Rol</p>
              <p className="text-foreground text-sm font-medium">Administrador</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-lg bg-background">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10">
              <Building className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-muted-foreground text-xs">Empresa</p>
              <p className="text-foreground text-sm font-medium">{BRAND_CONFIG.company.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-lg bg-background">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-muted-foreground text-xs">Estado</p>
              <p className="text-foreground text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Activo
              </p>
            </div>
          </div>
        </div>

        {/* Logout button */}
        <div className="mt-8 pt-6 border-t border-border">
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-destructive bg-destructive/10 hover:bg-destructive/20 transition-colors duration-200"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  )
}
