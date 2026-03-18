"use client"

import ProtectedRoute from "@/components/auth/ProtectedRoute"

export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <div className="p-8">
        <h2 className="text-2xl font-semibold mb-4 text-foreground">Panel de Administración</h2>
        <p className="text-muted-foreground">Esta sección es exclusiva para administradores.</p>
      </div>
    </ProtectedRoute>
  )
}