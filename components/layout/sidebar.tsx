"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Users, Clock, Calendar, ChevronsLeft, ChevronsRight, LogOut, User, Settings, Shield } from "lucide-react"
import type { UserRole } from "@/lib/types"
import { cn } from "@/lib/utils"
// ThemeToggle import removed due to missing module
import { BRAND_CONFIG } from "@/lib/config"

interface SidebarProps {
  user: {
    name: string
    email: string
    role: UserRole
  }
  collapsed: boolean
  onToggleCollapse: () => void
  onLogout: () => void
}

interface NavItem {
  id: string
  label: string
  icon: any
  href: string
  roles: UserRole[]
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: Home, href: "/dashboard", roles: ['ADMIN', 'HR', 'EMPLOYEE'] },
  { id: "vacations", label: "Vacaciones", icon: Clock, href: "/vacations", roles: ['ADMIN', 'HR', 'EMPLOYEE'] },
  { id: "employees", label: "Empleados", icon: Users, href: "/employees", roles: ['ADMIN', 'HR'] },
  { id: "admin", label: "Admin", icon: Shield, href: "/admin", roles: ['ADMIN'] },
  { id: "profile", label: "Perfil", icon: User, href: "/profile", roles: ['ADMIN', 'HR', 'EMPLOYEE'] },
]

export function Sidebar({ user, collapsed, onToggleCollapse, onLogout }: SidebarProps) {
  const pathname = usePathname()

  const filteredNavItems = navItems.filter(item => 
    user && item.roles.includes(user.role)
  )

  return (
    <aside
      className={cn(
        "flex flex-col bg-card border-r border-border shrink-0 transition-all duration-300 ease-in-out",
        collapsed ? "w-[100px]" : "w-64"
      )}
    >
      {/* Accent line */}
      <div
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--primary) 0%, rgba(227, 120, 94, 0.3) 100%)",
        }}
      />

      {/* Logo + Toggle */}
      <div className={cn("border-b border-border", collapsed ? "p-3" : "px-4 py-4")}>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 flex items-center justify-center">
            <Image
              src={BRAND_CONFIG.assets.logo}
              alt={`${BRAND_CONFIG.company.name} Logo`}
              width={40}
              height={40}
              className="h-full object-contain"
            />
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <h1 className="text-foreground text-base font-normal tracking-tight">
                {BRAND_CONFIG.company.name}
              </h1>
              <p className="text-muted-foreground text-xs">{BRAND_CONFIG.app.name}</p>
            </div>
          )}
          <button
            onClick={onToggleCollapse}
            className="shrink-0 flex items-center justify-center w-7 h-7 rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors duration-200"
            title={collapsed ? "Expandir" : "Colapsar"}
          >
            {collapsed ? (
              <ChevronsRight className="w-4 h-4" />
            ) : (
              <ChevronsLeft className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className={cn("flex-1 space-y-1", collapsed ? "p-2" : "p-4")}>
        {filteredNavItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.id}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                "w-full flex items-center rounded-lg text-left transition-all duration-200",
                collapsed ? "justify-center px-0 py-3" : "gap-3 px-4 py-3",
                isActive
                  ? "bg-sidebar-accent border-r-[3px] border-primary"
                  : "hover:bg-sidebar-accent text-muted-foreground"
              )}
            >
              <Icon
                className={cn(
                  "w-5 h-5 shrink-0",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              />
              {!collapsed && (
                <span className="text-foreground font-normal">{item.label}</span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User Info + Logout */}
      <div className={cn("border-t border-border", collapsed ? "p-2" : "p-3")}>
        <div className="flex items-center gap-2 mt-1">
          {/* ThemeToggle removed due to missing import */}
          <button
            onClick={onLogout}
            title={collapsed ? "Cerrar sesión" : undefined}
            className={cn(
              "flex-1 flex items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-200",
              collapsed ? "justify-center py-2" : "gap-3 px-3 py-2"
            )}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && (
              <span className="text-sm">Cerrar sesion</span>
            )}
          </button>
        </div>
      </div>
    </aside>
  )
}