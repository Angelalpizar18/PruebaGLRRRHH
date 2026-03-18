"use client"

import { Users, Clock, Sparkles, UserPlus, ClipboardCheck } from "lucide-react"
import type { Employee, VacationRequest } from "@/lib/types"
import { BRAND_CONFIG } from "@/lib/config"

interface DashboardProps {
  employees: Employee[]
  vacations: VacationRequest[]
  onNavigateEmployees: () => void
  onNavigateVacations: () => void
  onNavigatePendingVacations: () => void
  onAddEmployee: () => void
}

function StatCard({
  label,
  value,
  icon: Icon,
  onClick,
}: {
  label: string
  value: number
  icon: typeof Users
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg p-6 bg-card border border-border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-left w-full"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-[13px] font-normal">
            {label}
          </p>
          <p className="text-foreground text-[28px] font-light mt-2">{value}</p>
        </div>
        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
    </button>
  )
}

export function Dashboard({
  employees,
  vacations,
  onNavigateEmployees,
  onNavigateVacations,
  onNavigatePendingVacations,
  onAddEmployee,
}: DashboardProps) {
  const pendingCount = vacations.filter((v) => v.status === "pending").length
  const today = new Date().toISOString().split("T")[0]
  const onVacationToday = vacations.filter(
    (v) =>
      v.status === "approved" && v.startDate <= today && v.endDate >= today
  ).length

  return (
    <div className="p-8 animate-in fade-in duration-300">
      <header className="mb-8">
        <h2 className="text-foreground text-[28px] font-light mb-2 tracking-tight text-balance">
          {BRAND_CONFIG.app.name.toUpperCase()}
        </h2>
        <p className="text-muted-foreground text-sm">
          {BRAND_CONFIG.texts.dashboard.subtitle}
        </p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          label="Total Colaboradores"
          value={employees.length}
          icon={Users}
          onClick={onNavigateEmployees}
        />
        <StatCard
          label="Ausencias Pendientes"
          value={pendingCount}
          icon={Clock}
          onClick={onNavigatePendingVacations}
        />
        <StatCard
          label="Ausentes Hoy"
          value={onVacationToday}
          icon={Sparkles}
          onClick={onNavigateVacations}
        />
      </div>

      {/* Quick Actions */}
      <div className="rounded-lg p-6 bg-card border border-border">
        <h3 className="text-foreground font-normal text-base mb-4">
          Acciones Rápidas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={onAddEmployee}
            className="flex items-center gap-4 p-4 rounded-lg hover:opacity-90 transition-opacity text-left bg-primary/[0.08] border border-primary/20"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-foreground bg-primary">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <p className="text-foreground font-normal text-sm">
                {"Añadir Colaborador"}
              </p>
              <p className="text-muted-foreground text-xs mt-1">
                Registra un nuevo miembro
              </p>
            </div>
          </button>

          <button
            onClick={onNavigateVacations}
            className="flex items-center gap-4 p-4 rounded-lg hover:opacity-90 transition-opacity text-left bg-primary/[0.08] border border-primary/20"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-foreground bg-primary">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-foreground font-normal text-sm">
                Gestionar Ausencias
              </p>
              <p className="text-muted-foreground text-xs mt-1">
                Revisa solicitudes pendientes
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
