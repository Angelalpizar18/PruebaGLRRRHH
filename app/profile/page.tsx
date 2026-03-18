"use client"

import ProtectedRoute from "@/components/auth/ProtectedRoute"
import { useAuthStore } from "@/lib/store"

export default function ProfilePage() {
  const { user } = useAuthStore()

  if (!user) return null

  return (
    <ProtectedRoute allowedRoles={["ADMIN", "HR", "EMPLOYEE"]}>
      <div className="p-8">
        <h2 className="text-2xl font-semibold mb-6 text-foreground">Mi Perfil</h2>
        
        <div className="bg-card border border-border rounded-xl p-6 max-w-2xl">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold">
              {user.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 className="text-xl font-medium text-foreground">{user.name}</h3>
              <p className="text-muted-foreground">{user.email}</p>
              <span className="inline-block mt-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold border border-border">
                {user.role}
              </span>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-1">Información de la Cuenta</p>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="p-3 bg-secondary/20 rounded-lg">
                  <p className="text-xs text-muted-foreground">ID de Usuario</p>
                  <p className="text-sm font-medium">#{user.id}</p>
                </div>
                <div className="p-3 bg-secondary/20 rounded-lg">
                  <p className="text-xs text-muted-foreground">Estado</p>
                  <p className="text-sm font-medium text-green-600">Conectado</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}