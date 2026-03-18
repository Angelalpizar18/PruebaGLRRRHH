"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { useAuthStore } from "@/lib/store"
import { ThemeProvider } from "@/components/layout/theme-provider"
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, logout } = useAuthStore()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    // Verificar autenticación
    if (!user && pathname !== "/login") {
      router.push("/login")
    }
  }, [user, pathname, router])

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  // Si no está montado aún, evitamos renderizar contenido que dependa de localStorage o pathname
  if (!mounted) {
    return (
      <html lang="es" suppressHydrationWarning>
        <body className="bg-background"></body>
      </html>
    )
  }

  // Si estamos en login, no mostrar sidebar
  if (pathname === "/login") {
    return (
      <html lang="es" suppressHydrationWarning>
        <body className="bg-background">
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </body>
      </html>
    )
  }

  return (
    <html lang="es" suppressHydrationWarning>
      <body className="h-dvh flex overflow-hidden bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {user && (
            <Sidebar
              user={user}
              collapsed={sidebarCollapsed}
              onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
              onLogout={handleLogout}
            />
          )}
          <main className="flex-1 h-full overflow-auto">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
