"use client"

import { useState, useMemo } from "react"
import { Cake, Sparkles, Calendar as CalendarIcon, ChevronLeft, ChevronRight, Award, LayoutGrid, LayoutList, Flag } from "lucide-react"
import type { Employee } from "@/lib/types"
import { BRAND_CONFIG } from "@/lib/config"
import { cn } from "@/lib/utils"
import { CelebrationDetailsModal } from "./modals/modals"

interface BirthdaysTabProps {
  employees: Employee[]
  onShowCelebrations: (date: Date, events: any[]) => void
}

export function BirthdaysTab({ employees, onShowCelebrations }: BirthdaysTabProps) {
  const [viewMode, setViewMode] = useState<'weekly' | 'monthly'>('weekly')
  const [currentDate, setCurrentDate] = useState(new Date())

  // Helper para días festivos de México
  const getMexicanHoliday = (date: Date) => {
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    const dayOfWeek = date.getDay() // 0=Dom, 1=Lun...

    for (const holiday of BRAND_CONFIG.mexicanHolidays) {
      if (holiday.type === "fixed") {
        if (holiday.month === month && holiday.day === day) {
          // Si tiene años específicos (como cambio de poder ejecutivo)
          if ('years' in holiday && holiday.years && !holiday.years.includes(year as any)) continue
          return holiday.name
        }
      } else if (holiday.type === "monday") {
        // Solo puede ser festivo si es Lunes
        if (dayOfWeek === 1 && holiday.month === month) {
          // Encontrar qué lunes del mes es este día
          const firstDayOfMonth = new Date(year, month - 1, 1)
          const firstMondayOffset = (8 - firstDayOfMonth.getDay()) % 7
          const firstMonday = firstMondayOffset === 0 ? 1 : firstMondayOffset + 1
          
          // El día festivo es el n-ésimo lunes (holiday.day en este caso indica la posición del lunes)
          const targetDay = firstMonday + (holiday.day - 1) * 7
          if (day === targetDay) return holiday.name
        }
      }
    }
    return null
  }

  // Lógica para obtener los días de la semana actual (Lunes a Domingo)
  const weekDays = useMemo(() => {
    const start = new Date(currentDate)
    const dayOfWeek = start.getDay() // 0 (Dom) a 6 (Sab)
    const diff = start.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1) // Ajustar para que empiece en Lunes
    
    const monday = new Date(start.setDate(diff))
    
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday)
      d.setDate(monday.getDate() + i)
      return d
    })
  }, [currentDate])

  // Lógica para obtener los días del mes actual
  const monthDays = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    
    const firstDayOfMonth = new Date(year, month, 1)
    const lastDayOfMonth = new Date(year, month + 1, 0)
    
    // Obtener el primer lunes para rellenar el inicio del calendario
    const firstDayOfWeek = firstDayOfMonth.getDay()
    const diff = (firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1)
    const startCalendar = new Date(firstDayOfMonth)
    startCalendar.setDate(firstDayOfMonth.getDate() - diff)
    
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(startCalendar)
      d.setDate(startCalendar.getDate() + i)
      return d
    })
  }, [currentDate])

  // Obtener celebraciones por día
  const getCelebrationsForDate = (date: Date) => {
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()

    const events = []

    // Revisar Día Festivo de México
    const holidayName = getMexicanHoliday(date)
    if (holidayName) {
      events.push({
        id: `holiday-${date.getTime()}`,
        name: holidayName,
        type: 'holiday' as const,
        avatarColor: "#3498DB",
        department: "Feriado Oficial"
      })
    }

    const employeeEvents = employees.flatMap(emp => {
      const eEvents = []
      
      // Revisar Cumpleaños
      if (emp.birthDate) {
        const [bYear, bMonth, bDay] = emp.birthDate.split("-").map(Number)
        if (bMonth === month && bDay === day) {
          eEvents.push({
            id: `${emp.id}-birth`,
            name: `${emp.firstName} ${emp.lastName} ${emp.secondLastName}`.trim(),
            firstName: emp.firstName,
            lastName: emp.lastName,
            type: 'birthday' as const,
            avatarColor: emp.avatarColor,
            department: emp.department
          })
        }
      }

      // Revisar Aniversario (Fecha de ingreso)
      if (emp.startDate) {
        const [sYear, sMonth, sDay] = emp.startDate.split("-").map(Number)
        if (sMonth === month && sDay === day && sYear < year) {
          eEvents.push({
            id: `${emp.id}-anniversary`,
            name: `${emp.firstName} ${emp.lastName} ${emp.secondLastName}`.trim(),
            firstName: emp.firstName,
            lastName: emp.lastName,
            type: 'anniversary' as const,
            years: year - sYear,
            avatarColor: emp.avatarColor,
            department: emp.department
          })
        }
      }

      return eEvents
    })

    return [...events, ...employeeEvents]
  }

  const celebrationsByWeek = useMemo(() => {
    return weekDays.map(date => ({
      date,
      events: getCelebrationsForDate(date)
    }))
  }, [employees, weekDays])

  const celebrationsByMonth = useMemo(() => {
    return monthDays.map(date => ({
      date,
      events: getCelebrationsForDate(date)
    }))
  }, [employees, monthDays])

  function getDayName(date: Date) {
    const names = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
    const day = date.getDay()
    return names[day === 0 ? 6 : day - 1]
  }

  function getInitials(event: any) {
    if (event.type === 'holiday') return ""
    return (event.firstName?.[0] || "") + (event.lastName?.[0] || "")
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.getDate() === today.getDate() && 
           date.getMonth() === today.getMonth() && 
           date.getFullYear() === today.getFullYear()
  }

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth()
  }

  const handlePrev = () => {
    const newDate = new Date(currentDate)
    if (viewMode === 'weekly') {
      newDate.setDate(currentDate.getDate() - 7)
    } else {
      newDate.setMonth(currentDate.getMonth() - 1)
    }
    setCurrentDate(newDate)
  }

  const handleNext = () => {
    const newDate = new Date(currentDate)
    if (viewMode === 'weekly') {
      newDate.setDate(currentDate.getDate() + 7)
    } else {
      newDate.setMonth(currentDate.getMonth() + 1)
    }
    setCurrentDate(newDate)
  }

  const handleToday = () => {
    setCurrentDate(new Date())
  }

  return (
    <div className="p-8 animate-in fade-in duration-300">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-foreground text-[28px] font-light mb-2 tracking-tight">
            {viewMode === 'weekly' ? 'Celebraciones' : 'Calendario'}
          </h2>
          <p className="text-muted-foreground text-sm">
            {viewMode === 'weekly' 
              ? "Cumpleaños y Aniversarios de la semana" 
              : `${currentDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}`}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* View Toggle */}
          <div className="flex bg-secondary p-1 rounded-lg border border-border">
            <button
              onClick={() => setViewMode('weekly')}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                viewMode === 'weekly' 
                  ? "bg-card text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LayoutList className="w-4 h-4" />
              Semana
            </button>
            <button
              onClick={() => setViewMode('monthly')}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                viewMode === 'monthly' 
                  ? "bg-card text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LayoutGrid className="w-4 h-4" />
              Mes
            </button>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2 bg-secondary p-1 rounded-lg border border-border">
            <button
              onClick={handlePrev}
              className="p-1.5 hover:bg-card hover:text-foreground text-muted-foreground rounded-md transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleToday}
              className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider hover:bg-card hover:text-foreground text-muted-foreground rounded-md transition-all"
            >
              Hoy
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 hover:bg-card hover:text-foreground text-muted-foreground rounded-md transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {viewMode === 'weekly' ? (
        /* Calendario Semanal */
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {celebrationsByWeek.map(({ date, events }, index) => {
            const today = isToday(date)
            
            return (
              <div 
                key={index}
                onClick={() => onShowCelebrations(date, events)}
                className={cn(
                  "flex flex-col min-h-[400px] rounded-xl border transition-all cursor-pointer group",
                  today 
                    ? "bg-primary/[0.03] border-primary/30 ring-1 ring-primary/20 shadow-md" 
                    : "bg-card border-border hover:border-primary/40 hover:shadow-md"
                )}
              >
                {/* Cabecera del día */}
                <div className={cn(
                  "p-4 text-center border-b",
                  today ? "border-primary/20" : "border-border"
                )}>
                  <p className={cn(
                    "text-[11px] font-bold uppercase tracking-wider mb-1",
                    today ? "text-primary" : "text-muted-foreground"
                  )}>
                    {getDayName(date)}
                  </p>
                  <p className={cn(
                    "text-2xl font-light",
                    today ? "text-primary" : "text-foreground"
                  )}>
                    {date.getDate()}
                  </p>
                </div>

                {/* Lista de eventos */}
                <div className="flex-1 p-3 space-y-3">
                  {events.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center opacity-20 py-8">
                      <CalendarIcon className="w-6 h-6 mb-2" />
                      <span className="text-[10px] uppercase font-bold tracking-widest text-center px-2">Sin eventos</span>
                    </div>
                  ) : (
                    events.map((event) => (
                      <div 
                        key={event.id}
                        className={cn(
                          "p-3 rounded-lg border bg-card/50 backdrop-blur-sm animate-in zoom-in-95 duration-300",
                          event.type === 'birthday' ? "border-pink-200/50" : 
                          event.type === 'holiday' ? "border-blue-200/50" : "border-amber-200/50"
                        )}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div 
                            className="w-8 h-8 rounded-md flex items-center justify-center text-primary-foreground text-[10px] font-bold shrink-0"
                            style={{ background: event.avatarColor }}
                          >
                            {event.type === 'holiday' ? <Flag className="w-4 h-4" /> : getInitials(event)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12px] font-medium text-foreground leading-tight truncate">
                              {event.name}
                            </p>
                            <p className="text-[10px] text-muted-foreground truncate">
                              {event.department}
                            </p>
                          </div>
                        </div>

                        <div className={cn(
                          "flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                          event.type === 'birthday' 
                            ? "bg-pink-100 text-pink-700" :
                          event.type === 'holiday'
                            ? "bg-blue-100 text-blue-700"
                            : "bg-amber-100 text-amber-700"
                        )}>
                          {event.type === 'birthday' ? (
                            <>
                              <Cake className="w-3 h-3" />
                              Cumpleaños
                            </>
                          ) : event.type === 'holiday' ? (
                            <>
                              <Flag className="w-3 h-3" />
                              Festivo LFT
                            </>
                          ) : (
                            <>
                              <Award className="w-3 h-3" />
                              {event.years} {event.years === 1 ? 'Año' : 'Años'}
                            </>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Indicador de hoy */}
                {today && (
                  <div className="p-2 text-center bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest rounded-b-xl">
                    Hoy
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        /* Calendario Mensual */
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
          {/* Cabecera de días de la semana */}
          <div className="grid grid-cols-7 border-b border-border bg-secondary/30">
            {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map(day => (
              <div key={day} className="p-3 text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                {day}
              </div>
            ))}
          </div>
          
          {/* Cuadrícula de días */}
          <div className="grid grid-cols-7">
            {celebrationsByMonth.map(({ date, events }, index) => {
              const today = isToday(date)
              const currentMonth = isCurrentMonth(date)
              
              return (
                <div
                  key={index}
                  onClick={() => onShowCelebrations(date, events)}
                  className={cn(
                    "min-h-[100px] p-2 border-b border-r border-border transition-all cursor-pointer hover:bg-primary/[0.02]",
                    !currentMonth && "bg-secondary/20 opacity-40",
                    today && "bg-primary/[0.04] ring-1 ring-inset ring-primary/20",
                    (index + 1) % 7 === 0 && "border-r-0"
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={cn(
                      "text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full",
                      today ? "bg-primary text-primary-foreground" : "text-foreground"
                    )}>
                      {date.getDate()}
                    </span>
                    {events.length > 0 && (
                      <div className="flex gap-0.5">
                        {events.some(e => e.type === 'birthday') && <div className="w-1.5 h-1.5 rounded-full bg-pink-400" />}
                        {events.some(e => e.type === 'anniversary') && <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                        {events.some(e => e.type === 'holiday') && <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />}
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-1 max-h-[70px] overflow-hidden">
                    {events.slice(0, 2).map((event) => (
                      <div 
                        key={event.id}
                        className={cn(
                          "px-1.5 py-0.5 rounded text-[9px] font-medium truncate",
                          event.type === 'birthday' ? "bg-pink-100 text-pink-700" : 
                          event.type === 'holiday' ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                        )}
                      >
                        {event.name.split(" ")[0]}
                      </div>
                    ))}
                    {events.length > 2 && (
                      <div className="text-[9px] text-muted-foreground pl-1 font-medium">
                        + {events.length - 2} más
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
