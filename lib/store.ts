import { create } from "zustand"
import type { Employee, VacationRequest, UserRole, User } from './types'

const EMPLOYEES_KEY = 'rrhh_employees'
const VACATIONS_KEY = 'rrhh_vacations'
const AUTH_KEY = 'rrhh_auth'

interface AuthState {
  user: User | null
  setUser: (user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: (() => {
    if (typeof window === 'undefined') return null
    try {
      const stored = localStorage.getItem(AUTH_KEY)
      if (!stored) return null
      const parsed = JSON.parse(stored)
      // Si el objeto tiene una propiedad 'user' anidada (formato antiguo), extraemos solo el usuario
      if (parsed && parsed.user && typeof parsed.user === 'object') {
        return parsed.user
      }
      return parsed
    } catch {
      return null
    }
  })(),

  setUser: (user) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user))
    }
    set({ user })
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_KEY)
    }
    set({ user: null })
  },
}))

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9)
}

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #E3785E 0%, #d46847 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
  'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
]

// SSR-safe storage access
function getStorage<T>(key: string, fallback: T[]): T[] {
  if (typeof window === 'undefined') return fallback
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

function setStorage<T>(key: string, data: T[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(data))
}

export function getEmployees(): Employee[] {
  const employees = getStorage<any>(EMPLOYEES_KEY, [])
  
  // Migration for old name format and missing roles
  let migrated = false
  const updatedEmployees = employees.map((emp: any) => {
    let changed = false
    let newEmp = { ...emp }

    if (emp.name && !emp.firstName) {
      const parts = emp.name.split(" ")
      newEmp.firstName = parts[0] || ""
      newEmp.lastName = parts[1] || ""
      newEmp.secondLastName = parts.slice(2).join(" ") || ""
      delete newEmp.name
      changed = true
    }

    if (!emp.role) {
      newEmp.role = 'EMPLOYEE'
      changed = true
    } else if (emp.role === 'RH') {
      newEmp.role = 'HR'
      changed = true
    }

    if (changed) {
      migrated = true
      return newEmp
    }
    return emp
  })

  if (migrated) {
    setStorage(EMPLOYEES_KEY, updatedEmployees)
  }

  return updatedEmployees
}

export function addEmployee(data: Omit<Employee, 'id' | 'type' | 'avatarColor' | 'status'>): Employee {
  const employees = getEmployees()
  const newEmployee: Employee = {
    ...data,
    id: generateId(),
    type: 'employee',
    avatarColor: AVATAR_GRADIENTS[Math.floor(Math.random() * AVATAR_GRADIENTS.length)],
    status: 'active',
  }
  employees.push(newEmployee)
  setStorage(EMPLOYEES_KEY, employees)
  return newEmployee
}

export function updateEmployee(id: string, updates: Partial<Omit<Employee, 'id' | 'type'>>): boolean {
  const employees = getEmployees()
  const index = employees.findIndex(e => e.id === id)
  if (index !== -1) {
    employees[index] = { ...employees[index], ...updates }
    setStorage(EMPLOYEES_KEY, employees)
    return true
  }
  return false
}

export function deleteEmployee(id: string): boolean {
  const employees = getEmployees()
  const filtered = employees.filter(e => e.id !== id)
  if (filtered.length < employees.length) {
    setStorage(EMPLOYEES_KEY, filtered)
    // Also delete related vacations
    const vacations = getVacations().filter(v => v.employeeId !== id)
    setStorage(VACATIONS_KEY, vacations)
    return true
  }
  return false
}

export function getVacations(): VacationRequest[] {
  return getStorage<VacationRequest>(VACATIONS_KEY, [])
}

export function addVacation(data: Omit<VacationRequest, 'id' | 'type'>): VacationRequest {
  const vacations = getVacations()
  const newVacation: VacationRequest = {
    ...data,
    id: generateId(),
    type: 'vacation',
  }
  vacations.push(newVacation)
  setStorage(VACATIONS_KEY, vacations)
  return newVacation
}

export function updateVacationStatus(id: string, status: 'approved' | 'rejected'): boolean {
  const vacations = getVacations()
  const index = vacations.findIndex(v => v.id === id)
  if (index !== -1) {
    vacations[index].status = status
    setStorage(VACATIONS_KEY, vacations)
    return true
  }
  return false
}

export function deleteVacation(id: string): boolean {
  const vacations = getVacations()
  const filtered = vacations.filter(v => v.id !== id)
  if (filtered.length < vacations.length) {
    setStorage(VACATIONS_KEY, filtered)
    return true
  }
  return false
}