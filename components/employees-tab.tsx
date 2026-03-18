"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  Filter,
  ChevronDown,
  Trash2,
  Edit2,
  Building2,
  Mail,
  Phone,
  Users,
  UserCheck,
  UserX,
  Calendar,
} from "lucide-react"
import type { Employee } from "@/lib/types"
import { cn, calculateMaxVacationDays } from "@/lib/utils"
import { BRAND_CONFIG } from "@/lib/config"

interface EmployeesTabProps {
  employees: Employee[]
  onAddEmployee: () => void
  onEditEmployee: (emp: Employee) => void
  onToggleStatus: (emp: Employee) => void
  onDeleteEmployee: (employee: Employee) => void
}

export function EmployeesTab({
  employees,
  onAddEmployee,
  onEditEmployee,
  onToggleStatus,
  onDeleteEmployee,
}: EmployeesTabProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [filterName, setFilterName] = useState("")
  const [filterDepartment, setFilterDepartment] = useState("")
  const [filterPosition, setFilterPosition] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all")
  const [activeDepartment, setActiveDepartment] = useState("all")

  const departments = [...new Set(employees.map((e) => e.department))].sort()

  const filteredEmployees = employees.filter((emp) => {
    const fullName = `${emp.firstName} ${emp.lastName} ${emp.secondLastName}`.trim()
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      const matchesSearch =
        fullName.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q) ||
        emp.position.toLowerCase().includes(q)
      if (!matchesSearch) return false
    }
    if (filterName && !fullName.toLowerCase().includes(filterName.toLowerCase()))
      return false
    if (filterDepartment && emp.department !== filterDepartment) return false
    if (
      filterPosition &&
      !emp.position.toLowerCase().includes(filterPosition.toLowerCase())
    )
      return false
    if (activeDepartment !== "all" && emp.department !== activeDepartment)
      return false
    if (filterStatus !== "all" && emp.status !== filterStatus)
      return false
    return true
  })

  function clearFilters() {
    setSearchQuery("")
    setFilterName("")
    setFilterDepartment("")
    setFilterPosition("")
    setFilterStatus("all")
  }

  function getInitials(firstName: string, lastName: string) {
    return (firstName[0] || "") + (lastName[0] || "")
  }

  return (
    <div className="p-8 animate-in fade-in duration-300">
      <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-foreground text-[28px] font-light mb-2 tracking-tight">
            {BRAND_CONFIG.texts.employees.title}
          </h2>
          <p className="text-muted-foreground text-sm">
            {BRAND_CONFIG.texts.employees.subtitle}
          </p>
        </div>
        <button
          onClick={onAddEmployee}
          className="inline-flex items-center gap-2 text-primary-foreground px-5 py-2.5 rounded-lg font-medium transition-all bg-primary hover:bg-[#d46847] hover:shadow-md w-fit"
        >
          <Plus className="w-5 h-5" />
          {"Añadir Colaborador"}
        </button>
      </header>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar colaborador..."
            className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-foreground"
          />
        </div>

        {/* Advanced Filters */}
        <div className="rounded-lg p-4 bg-secondary border border-border">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center justify-between w-full"
          >
            <span className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Filter className="w-4 h-4" />
              Filtros avanzados
            </span>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-muted-foreground transition-transform",
                showAdvanced && "rotate-180"
              )}
            />
          </button>

          {showAdvanced && (
            <div className="mt-4 pt-4 border-t border-border space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-2">
                  Buscar por nombre
                </label>
                <input
                  type="text"
                  value={filterName}
                  onChange={(e) => setFilterName(e.target.value)}
                  placeholder="Nombre completo..."
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-foreground"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-2">
                  Buscar por área
                </label>
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-foreground"
                >
                  <option value="">{"Todas las áreas"}</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-2">
                  Buscar por puesto
                </label>
                <input
                  type="text"
                  value={filterPosition}
                  onChange={(e) => setFilterPosition(e.target.value)}
                  placeholder="Puesto..."
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-foreground"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-2">
                  Estado
                </label>
                <div className="flex gap-2">
                  {(["all", "active", "inactive"] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={cn(
                        "flex-1 px-3 py-1.5 rounded-md text-xs font-medium border transition-all",
                        filterStatus === status
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-muted-foreground border-border hover:bg-secondary"
                      )}
                    >
                      {status === "all" ? "Todos" : status === "active" ? "Activos" : "Inactivos"}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={clearFilters}
                className="w-full px-3 py-2 text-sm font-medium rounded-lg transition-colors text-muted-foreground bg-card border border-border hover:bg-secondary"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>

        {/* Department filter pills */}
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-3">
            {"Filtrar por área:"}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveDepartment("all")}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeDepartment === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground border border-border hover:bg-primary/10"
              )}
            >
              Todos
            </button>
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setActiveDepartment(dept)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  activeDepartment === dept
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground border border-border hover:bg-primary/10"
                )}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEmployees.length === 0 ? (
          <div className="col-span-full rounded-lg p-8 border border-border text-center bg-card">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-secondary">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">
              {employees.length === 0
                ? "No hay colaboradores registrados"
                : "No se encontraron colaboradores"}
            </p>
            <p className="text-muted-foreground/60 text-xs mt-1">
              {employees.length === 0
                ? "Añade el primer miembro del equipo"
                : "Intenta con otros filtros o busca un nombre diferente"}
            </p>
          </div>
        ) : (
          filteredEmployees.map((emp) => {
            const fullName = `${emp.firstName} ${emp.lastName} ${emp.secondLastName}`.trim()
            return (
              <div
                key={emp.id}
                className={cn(
                  "rounded-lg p-6 border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg animate-in fade-in duration-300",
                  emp.status === "inactive" && "opacity-60"
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-14 h-14 rounded-lg flex items-center justify-center text-primary-foreground font-medium text-lg"
                    style={{ background: emp.avatarColor }}
                  >
                    {getInitials(emp.firstName, emp.lastName)}
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => onToggleStatus(emp)}
                      className={cn(
                        "p-2 transition-colors rounded-lg",
                        emp.status === "active"
                          ? "text-green-500 hover:bg-green-500/10"
                          : "text-amber-500 hover:bg-amber-500/10"
                      )}
                      title={emp.status === "active" ? "Desactivar" : "Activar"}
                    >
                      {emp.status === "active" ? <UserCheck className="w-5 h-5" /> : <UserX className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => onEditEmployee(emp)}
                      className="p-2 transition-colors rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10"
                      aria-label={`Editar a ${fullName}`}
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => onDeleteEmployee(emp)}
                      className="p-2 transition-colors rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      aria-label={`Eliminar a ${fullName}`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-foreground font-normal text-base">
                      {fullName}
                    </h4>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-secondary text-muted-foreground border border-border">
                      {emp.role}
                    </span>
                  </div>
                  <span className={cn(
                    "text-[10px] font-medium px-2 py-0.5 rounded-full uppercase",
                    emp.status === "active" ? "bg-green-500/10 text-green-600" : "bg-muted text-muted-foreground"
                  )}>
                    {emp.status === "active" ? "Activo" : "Inactivo"}
                  </span>
                </div>
                <p className="text-primary font-normal text-[13px] mb-3">
                  {emp.position}
                </p>
                <div className="border-t border-border pt-3 mt-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building2 className="w-4 h-4 shrink-0" />
                    <span>{emp.department}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Vacaciones anuales: <span className="text-primary font-medium">{calculateMaxVacationDays(emp.startDate)} días</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="truncate">{emp.email}</span>
                  </div>
                  {emp.phone && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>{emp.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
