import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Calcula los días de vacaciones anuales según la antigüedad (LFT México)
 * @param startDate Fecha de ingreso en formato YYYY-MM-DD
 * @returns Número de días de vacaciones permitidos
 */
export function calculateMaxVacationDays(startDate: string): number {
  if (!startDate) return 0
  
  const start = new Date(startDate)
  const now = new Date()
  
  // Calcular años de antigüedad
  let years = now.getFullYear() - start.getFullYear()
  const m = now.getMonth() - start.getMonth()
  if (m < 0 || (m === 0 && now.getDate() < start.getDate())) {
    years--
  }

  if (years < 1) return 0 // Menos de un año no tiene días de vacaciones según LFT
  
  if (years === 1) return 12
  if (years === 2) return 14
  if (years === 3) return 16
  if (years === 4) return 18
  if (years === 5) return 20
  if (years >= 6 && years <= 10) return 22
  if (years >= 11 && years <= 15) return 24
  if (years >= 16 && years <= 20) return 26
  if (years >= 21 && years <= 25) return 28
  if (years >= 26 && years <= 30) return 30
  return 32 // Más de 30 años
}
