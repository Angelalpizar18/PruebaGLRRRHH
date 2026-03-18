export interface Employee {
  id: string
  type: 'employee'
  firstName: string
  lastName: string
  secondLastName: string
  email: string
  department: string
  position: string
  phone: string
  startDate: string
  birthDate: string
  avatarColor: string
  status: 'active' | 'inactive'
  role: UserRole
}

export type UserRole = "ADMIN" | "HR" | "EMPLOYEE"

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
}

export type VacationReason = 
  | 'Incapacidad maternidad/Adopción' 
  | 'Ausencia paternidad/Adopción' 
  | 'Enfermedad General (IMSS Y PARTICULAR)' 
  | 'Fallecimiento de familiar'
  | 'Vacaciones'

export interface VacationRequest {
  id: string
  type: 'vacation'
  employeeId: string
  startDate: string
  endDate: string
  days: number
  reason: VacationReason
  status: 'pending' | 'approved' | 'rejected'
  attachments?: string[] // URLs o nombres de archivos
}

export type TabType = 'dashboard' | 'employees' | 'vacations' | 'birthdays' | 'profile'
