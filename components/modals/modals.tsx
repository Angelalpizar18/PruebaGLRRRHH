"use client"

import { useState, useEffect, FormEvent, useMemo } from "react"
import { Trash2, Cake, Award, Sparkles, X, Flag, AlertCircle, Upload, FileText } from "lucide-react"
import type { Employee } from "@/lib/types"
import { BRAND_CONFIG } from "@/lib/config"
import { cn, calculateMaxVacationDays } from "@/lib/utils"

/* ──────────────────────────────────────────────
   Shared overlay
   ────────────────────────────────────────────── */
function ModalOverlay({
  children,
  onClose,
}: {
  children: React.ReactNode
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-background/60 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg bg-card rounded-lg shadow-2xl max-h-[90vh] overflow-auto">
        {children}
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   Celebration Details Modal
   ────────────────────────────────────────────── */
interface CelebrationEvent {
  id: string
  name: string
  firstName?: string
  lastName?: string
  type: 'birthday' | 'anniversary' | 'holiday'
  years?: number
  avatarColor: string
  department: string
}

interface CelebrationDetailsModalProps {
  open: boolean
  onClose: () => void
  date: Date | null
  events: CelebrationEvent[]
}

export function CelebrationDetailsModal({
  open,
  onClose,
  date,
  events,
}: CelebrationDetailsModalProps) {
  if (!open || !date) return null

  const dayName = date.toLocaleDateString('es-ES', { weekday: 'long' })
  const dayNumber = date.getDate()
  const monthName = date.toLocaleDateString('es-ES', { month: 'long' })

  function getInitials(event: CelebrationEvent) {
    if (event.type === 'holiday') return ""
    return (event.firstName?.[0] || "") + (event.lastName?.[0] || "")
  }

  return (
    <ModalOverlay onClose={onClose}>
      <div className="p-6 border-b border-border flex justify-between items-center">
        <div>
          <h3 className="text-foreground text-lg font-normal capitalize">
            {dayName} {dayNumber}
          </h3>
          <p className="text-muted-foreground text-[13px] capitalize">
            {monthName}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-secondary rounded-full text-muted-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-6">
        {events.map((event) => (
          <div key={event.id} className="flex gap-4 items-start animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0"
              style={{ background: event.avatarColor }}
            >
              {event.type === 'holiday' ? <Flag className="w-5 h-5" /> : getInitials(event)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-foreground font-normal text-base truncate">
                  {event.name}
                </h4>
                {event.type === 'birthday' && (
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase">
                    <Cake className="w-3 h-3" />
                    Cumpleaños
                  </div>
                )}
                {event.type === 'anniversary' && (
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 text-[10px] font-bold uppercase">
                    <Award className="w-3 h-3" />
                    {event.years} Años
                  </div>
                )}
                {event.type === 'holiday' && (
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 text-[10px] font-bold uppercase border border-indigo-500/20">
                    <Sparkles className="w-3 h-3" />
                    Festivo
                  </div>
                )}
              </div>
              <p className="text-muted-foreground text-sm">
                {event.type === 'holiday' ? 'Día festivo oficial' : event.department}
              </p>
            </div>
          </div>
        ))}
      </div>
    </ModalOverlay>
  )
}

/* ──────────────────────────────────────────────
   Employee Modal
   ────────────────────────────────────────────── */
interface EmployeeModalProps {
  open: boolean
  onClose: () => void
  initialData?: Employee | null
  onSubmit: (data: {
    firstName: string
    lastName: string
    secondLastName: string
    email: string
    department: string
    position: string
    phone: string
    startDate: string
    birthDate: string
    role: string
  }) => void
}

export function EmployeeModal({
  open,
  onClose,
  initialData,
  onSubmit,
}: EmployeeModalProps) {
  if (!open) return null

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    onSubmit({
      firstName: (fd.get("firstName") as string).toUpperCase().trim(),
      lastName: (fd.get("lastName") as string).toUpperCase().trim(),
      secondLastName: (fd.get("secondLastName") as string || "").toUpperCase().trim(),
      email: (fd.get("email") as string).toLowerCase().trim(),
      department: fd.get("department") as string,
      position: fd.get("position") as string,
      phone: (fd.get("phone") as string).slice(0, 10),
      startDate: fd.get("startDate") as string,
      birthDate: fd.get("birthDate") as string,
      role: fd.get("role") as string,
    })
  }

  return (
    <ModalOverlay onClose={onClose}>
      <div className="p-6 border-b border-border">
        <h3 className="text-foreground text-lg font-normal mb-1">
          {initialData ? "Editar Colaborador" : "Nuevo Colaborador"}
        </h3>
        <p className="text-muted-foreground text-[13px]">
          {initialData
            ? "Actualiza la información del colaborador"
            : "Completa los datos para dar de alta a un nuevo miembro"}
        </p>
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label
              htmlFor="emp-firstName"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Nombre(s) *
            </label>
            <input
              type="text"
              id="emp-firstName"
              name="firstName"
              required
              defaultValue={initialData?.firstName}
              placeholder="Ej. ÁNGEL ARTEMIO"
              className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground uppercase"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="emp-lastName"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Primer Apellido *
              </label>
              <input
                type="text"
                id="emp-lastName"
                name="lastName"
                required
                defaultValue={initialData?.lastName}
                placeholder="Ej. ALPIZAR"
                className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground uppercase"
              />
            </div>
            <div>
              <label
                htmlFor="emp-secondLastName"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Segundo Apellido
              </label>
              <input
                type="text"
                id="emp-secondLastName"
                name="secondLastName"
                defaultValue={initialData?.secondLastName}
                placeholder="Ej. NOH"
                className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground uppercase"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="emp-email"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Correo Electrónico *
            </label>
            <input
              type="email"
              id="emp-email"
              name="email"
              required
              defaultValue={initialData?.email}
              placeholder="ejemplo@empresa.com"
              className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground lowercase"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="emp-dept"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Área / Departamento *
              </label>
              <select
                id="emp-dept"
                name="department"
                required
                defaultValue={initialData?.department}
                className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground"
              >
                <option value="">Seleccionar...</option>
                {BRAND_CONFIG.departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="emp-pos"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Puesto *
              </label>
              <input
                type="text"
                id="emp-pos"
                name="position"
                required
                defaultValue={initialData?.position}
                placeholder="Ej. Analista TI"
                className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="emp-phone"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Teléfono (10 dígitos)
              </label>
              <input
                type="tel"
                id="emp-phone"
                name="phone"
                maxLength={10}
                defaultValue={initialData?.phone}
                placeholder="9991234567"
                className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground"
              />
            </div>
            <div>
              <label
                htmlFor="emp-birth"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Fecha de Nacimiento *
              </label>
              <input
                type="date"
                id="emp-birth"
                name="birthDate"
                required
                defaultValue={initialData?.birthDate}
                className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label
                htmlFor="emp-start"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Fecha de ingreso *
              </label>
              <input
                type="date"
                id="emp-start"
                name="startDate"
                required
                defaultValue={initialData?.startDate}
                className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground"
              />
            </div>
            <div>
              <label
                htmlFor="emp-role"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Rol *
              </label>
              <select
                id="emp-role"
                name="role"
                required
                defaultValue={initialData?.role || "EMPLOYEE"}
                className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground"
              >
                <option value="ADMIN">ADMINISTRADOR</option>
                <option value="HR">GERENTE DE RECURSOS HUMANOS</option>
                <option value="EMPLOYEE">COLABORADOR</option>
              </select>
            </div>
          </div>
        </div>
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-border rounded-lg font-medium transition-colors text-muted-foreground bg-card hover:bg-secondary"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2.5 text-primary-foreground rounded-lg font-medium transition-all bg-primary hover:bg-[#d46847]"
          >
            {initialData ? "Guardar Cambios" : "Crear Colaborador"}
          </button>
        </div>
      </form>
    </ModalOverlay>
  )
}

/* ──────────────────────────────────────────────
   Vacation Modal
   ────────────────────────────────────────────── */
const VACATION_REASONS = [
  "Vacaciones",
  "Incapacidad Maternidad/Adopción",
  "Ausencia Paternidad/Adopción",
  "Enfermedad General (IMSS Y PARTICULAR)",
  "Fallecimiento de familiar",
  "Matrimonio",
]

interface VacationModalProps {
  open: boolean
  onClose: () => void
  employees: Employee[]
  onSubmit: (data: {
    employeeId: string
    startDate: string
    endDate: string
    days: number
    reason: string
    attachments?: string[]
  }) => void
}

export function VacationModal({
  open,
  onClose,
  employees,
  onSubmit,
}: VacationModalProps) {
  const [saving, setSaving] = useState(false)
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("")
  const [selectedReason, setSelectedReason] = useState("")
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const selectedEmployee = employees.find(e => e.id === selectedEmployeeId)
  const maxDays = selectedEmployee ? calculateMaxVacationDays(selectedEmployee.startDate) : 0
  
  const todayStr = new Date().toISOString().split("T")[0]
  const isStartDateInvalid = startDate !== "" && startDate < todayStr
  const isEndDateInvalid = startDate !== "" && endDate !== "" && endDate < startDate
  const isDateRangeInvalid = isStartDateInvalid || isEndDateInvalid

  const days = useMemo(() => {
    if (!startDate || !endDate || isDateRangeInvalid) return 0
    const start = new Date(startDate)
    const end = new Date(endDate)
    let count = 0
    const current = new Date(start)

    while (current <= end) {
      // 0 es Domingo
      if (current.getDay() !== 0) {
        count++
      }
      current.setDate(current.getDate() + 1)
    }
    return count
  }, [startDate, endDate, isDateRangeInvalid])

  const isExceedingLimit = selectedReason === "Vacaciones" && days > maxDays

  useEffect(() => {
    if (!open) {
      setStartDate("")
      setEndDate("")
      setSelectedEmployeeId("")
      setSelectedReason("")
      setSelectedFiles([])
    }
  }, [open])

  if (!open) return null

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      const files = Array.from(e.target.files).filter(file => 
        file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
      )
      setSelectedFiles(files)
    }
  }

  function removeFile(index: number) {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (days <= 0 || isExceedingLimit || isDateRangeInvalid) return
    setSaving(true)
    const fd = new FormData(e.currentTarget)
    
    // Simular subida de archivos obteniendo sus nombres
    const attachments = selectedFiles.map(file => file.name)

    onSubmit({
      employeeId: fd.get("employeeId") as string,
      reason: fd.get("reason") as string,
      startDate,
      endDate,
      days,
      attachments,
    })
    setSaving(false)
  }

  return (
    <ModalOverlay onClose={onClose}>
      <div className="p-6 border-b border-border">
        <h3 className="text-foreground text-lg font-normal mb-1">
          Nueva Solicitud de Ausencia
        </h3>
        <p className="text-muted-foreground text-[13px]">
          Registra una solicitud de ausencia o vacaciones
        </p>
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label
            htmlFor="vac-employee"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Colaborador *
          </label>
          <select
            id="vac-employee"
            name="employeeId"
            required
            value={selectedEmployeeId}
            onChange={(e) => setSelectedEmployeeId(e.target.value)}
            className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground"
          >
            <option value="">Seleccionar colaborador...</option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>
                {`${e.firstName} ${e.lastName} ${e.secondLastName}`.trim()} - {e.department}
              </option>
            ))}
          </select>
          {selectedEmployee && (
            <p className="mt-2 text-[11px] text-muted-foreground px-1">
              <span>Días de vacaciones permitidos por antigüedad: </span>
              <span className="font-bold text-primary">{maxDays} días</span>
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="vac-reason"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Motivo de la ausencia *
          </label>
          <select
             id="vac-reason"
             name="reason"
             required
             value={selectedReason}
             onChange={(e) => setSelectedReason(e.target.value)}
             className="w-full px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground"
           >
             <option value="">Seleccionar motivo...</option>
             {VACATION_REASONS.map((reason) => (
               <option key={reason} value={reason}>
                 {reason}
               </option>
             ))}
           </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="vac-start"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Fecha inicio *
            </label>
            <input
              type="date"
              id="vac-start"
              name="startDate"
              required
              value={startDate}
              min={todayStr}
              onChange={(e) => setStartDate(e.target.value)}
              className={cn(
                "w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground",
                isStartDateInvalid ? "border-destructive" : "border-border"
              )}
            />
            {isStartDateInvalid && (
              <p className="text-[10px] text-destructive mt-1">
                La fecha de inicio no puede ser anterior a hoy. Por favor seleccione una fecha válida.
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="vac-end"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Fecha fin *
            </label>
            <input
              type="date"
              id="vac-end"
              name="endDate"
              required
              value={endDate}
              min={startDate || todayStr}
              onChange={(e) => setEndDate(e.target.value)}
              className={cn(
                "w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all bg-card text-muted-foreground [&:valid]:text-foreground",
                isEndDateInvalid ? "border-destructive" : "border-border"
              )}
            />
            {isEndDateInvalid && (
              <p className="text-[10px] text-destructive mt-1">
                La fecha de fin no puede ser anterior a la fecha de inicio. Por favor seleccione una fecha válida.
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Adjuntar archivos
          </label>
          <div className="relative group">
            <input
              type="file"
              multiple
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              title=""
            />
            <div className="w-full px-4 py-6 border-2 border-dashed border-border rounded-lg bg-secondary/20 flex flex-col items-center justify-center gap-2 group-hover:border-primary/50 transition-colors">
              <Upload className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              <p className="text-xs text-muted-foreground font-medium">
                {selectedFiles.length > 0 
                  ? `${selectedFiles.length} archivo(s) seleccionado(s)` 
                  : "Haga clic o arrastre archivos aquí"}
              </p>
              <p className="text-[10px] text-muted-foreground/60 uppercase tracking-widest">
                ÚNICAMENTE FORMATO PDF (MAX. 5MB)
              </p>
            </div>
          </div>

          {selectedFiles.length > 0 && (
            <div className="mt-3 space-y-2">
              {selectedFiles.map((file, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-2 bg-card border border-border rounded-md group/file animate-in fade-in slide-in-from-top-1 duration-200"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-xs text-foreground truncate max-w-[200px]">
                      {file.name}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      ({(file.size / 1024).toFixed(1)} KB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="p-1 hover:bg-destructive/10 text-muted-foreground hover:text-destructive rounded transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {days > 0 && (
          <div className={cn(
            "rounded-lg p-3 text-center transition-all",
            isExceedingLimit ? "bg-destructive/10 border border-destructive/20" : "bg-primary/10"
          )}>
            <div className="flex items-center justify-center gap-2">
              <span className={cn(
                "font-normal",
                isExceedingLimit ? "text-destructive" : "text-primary"
              )}>
                {"Días solicitados: "}
                <span className="font-bold">{days}</span>
              </span>
              {isExceedingLimit && <AlertCircle className="w-4 h-4 text-destructive" />}
            </div>
            {isExceedingLimit && (
              <p className="text-[11px] text-destructive mt-1 font-medium">
                La solicitud excede los {maxDays} días permitidos por ley
              </p>
            )}
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-border rounded-lg font-medium transition-colors text-muted-foreground bg-card hover:bg-secondary"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={saving || days <= 0 || isExceedingLimit || isDateRangeInvalid}
            className="flex-1 px-4 py-2.5 text-primary-foreground rounded-lg font-medium transition-all bg-primary hover:bg-[#d46847] disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed"
          >
            {saving ? "Enviando..." : "Enviar Solicitud"}
          </button>
        </div>
      </form>
    </ModalOverlay>
  )
}

/* ──────────────────────────────────────────────
   Delete Confirmation Modal
   ────────────────────────────────────────────── */
interface DeleteModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  message: string
}

export function DeleteModal({
  open,
  onClose,
  onConfirm,
  message,
}: DeleteModalProps) {
  if (!open) return null

  return (
    <ModalOverlay onClose={onClose}>
      <div className="p-6">
        <div className="flex items-center gap-4 mb-4 text-destructive">
          <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <Trash2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-normal text-foreground">Eliminar Registro</h3>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          {message}
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-border rounded-lg font-medium transition-colors text-muted-foreground hover:bg-secondary bg-card"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 bg-destructive text-destructive-foreground rounded-lg font-medium transition-all hover:bg-destructive/90"
          >
            Eliminar permanentemente
          </button>
        </div>
      </div>
    </ModalOverlay>
  )
}