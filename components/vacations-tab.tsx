"use client"

import { useState, useEffect } from "react"
import { Plus, Calendar, Check, X, Trash2 } from "lucide-react"
import type { Employee, VacationRequest } from "@/lib/types"
import { cn } from "@/lib/utils"
import { BRAND_CONFIG } from "@/lib/config"

interface VacationsTabProps {
  employees: Employee[]
  vacations: VacationRequest[]
  onAddVacation: () => void
  onUpdateStatus: (id: string, status: "approved" | "rejected") => void
  onDeleteVacation: (vacation: VacationRequest) => void
  defaultFilter?: string
}

const STATUS_STYLES: Record<
  string,
  { bg: string; color: string; label: string }
> = {
  pending: { bg: "bg-amber-100", color: "text-amber-800", label: "Pendiente" },
  approved: {
    bg: "bg-emerald-100",
    color: "text-emerald-800",
    label: "Aprobada",
  },
  rejected: { bg: "bg-red-100", color: "text-red-800", label: "Rechazada" },
}

export function VacationsTab({
  employees,
  vacations,
  onAddVacation,
  onUpdateStatus,
  onDeleteVacation,
  defaultFilter = "all",
}: VacationsTabProps) {
  const [activeFilter, setActiveFilter] = useState<string>(defaultFilter)

  useEffect(() => {
    setActiveFilter(defaultFilter)
  }, [defaultFilter])

  const filtered =
    activeFilter === "all"
      ? [...vacations]
      : vacations.filter((v) => v.status === activeFilter)

  const sorted = filtered.sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  )

  function getEmployeeName(employeeId: string) {
    const emp = employees.find((e) => e.id === employeeId)
    return emp 
      ? `${emp.firstName} ${emp.lastName} ${emp.secondLastName}`.trim()
      : "Colaborador no encontrado"
  }

  function getInitials(employeeId: string) {
    const emp = employees.find((e) => e.id === employeeId)
    if (!emp) return "??"
    return (emp.firstName[0] || "") + (emp.lastName[0] || "")
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  const filterButtons = [
    { key: "all", label: "Todas" },
    { key: "pending", label: "Pendientes" },
    { key: "approved", label: "Aprobadas" },
    { key: "rejected", label: "Rechazadas" },
  ]

  return (
    <div className="p-8 animate-in fade-in duration-300">
      <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-foreground text-[28px] font-light mb-2 tracking-tight">
            Gestión de Ausencias
          </h2>
          <p className="text-muted-foreground text-sm">
            Administra solicitudes de vacaciones e incapacidades
          </p>
        </div>
        <button
          onClick={onAddVacation}
          className="inline-flex items-center gap-2 text-primary-foreground px-5 py-2.5 rounded-lg font-medium transition-all bg-primary hover:bg-[#d46847] hover:shadow-md w-fit"
        >
          <Plus className="w-5 h-5" />
          {"Nueva Solicitud"}
        </button>
      </header>

      {/* Status Filters */}
      <div className="mb-6">
        <p className="text-sm font-medium text-muted-foreground mb-3">
          Filtrar por estado:
        </p>
        <div className="flex flex-wrap gap-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              onClick={() => setActiveFilter(btn.key)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeFilter === btn.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground border border-border hover:bg-primary/10"
              )}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vacations List */}
      <div className="space-y-4">
        {sorted.length === 0 ? (
          <div className="rounded-lg p-8 border border-border text-center bg-card">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-secondary">
              <Calendar className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">
              {activeFilter === "all"
                ? "No hay solicitudes de ausencias"
                : "No hay solicitudes con este estado"}
            </p>
            <p className="text-muted-foreground/60 text-xs mt-1">
              {"Las solicitudes apareceran aquí"}
            </p>
          </div>
        ) : (
          sorted.map((vac) => {
            const empName = getEmployeeName(vac.employeeId)
            const statusInfo = STATUS_STYLES[vac.status]

            return (
              <div
                key={vac.id}
                className="rounded-lg p-6 border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg animate-in fade-in duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center text-primary-foreground font-medium"
                      style={{
                        background:
                          "linear-gradient(135deg, #E3785E 0%, #d46847 100%)",
                      }}
                    >
                      {getInitials(vac.employeeId)}
                    </div>
                    <div>
                      <h4 className="text-foreground font-normal text-sm">
                        {empName}
                      </h4>
                      <p className="text-muted-foreground text-xs mt-1">
                        {formatDate(vac.startDate)} -{" "}
                        {formatDate(vac.endDate)}
                      </p>
                      <p className="text-primary font-medium text-[11px] mt-0.5 uppercase tracking-wider">
                        {vac.reason}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-sm font-medium",
                        statusInfo.bg,
                        statusInfo.color
                      )}
                    >
                      {statusInfo.label}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-secondary text-muted-foreground border border-border">
                      {vac.days} {"dias"}
                    </span>
                    {vac.status === "pending" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => onUpdateStatus(vac.id, "approved")}
                          className="p-2 rounded-lg transition-colors text-emerald-500 hover:bg-emerald-500/10"
                          title="Aprobar"
                          aria-label="Aprobar solicitud"
                        >
                          <Check className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => onUpdateStatus(vac.id, "rejected")}
                          className="p-2 rounded-lg transition-colors text-destructive hover:bg-destructive/10"
                          title="Rechazar"
                          aria-label="Rechazar solicitud"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                    <button
                      onClick={() => onDeleteVacation(vac)}
                      className="p-2 rounded-lg transition-colors text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      title="Eliminar"
                      aria-label="Eliminar solicitud"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
