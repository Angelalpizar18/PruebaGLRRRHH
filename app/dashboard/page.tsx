"use client"

import { useEffect, useState } from "react"
import { Dashboard } from "@/components/dashboard"
import { getEmployees, getVacations } from "@/lib/store"
import { useRouter } from "next/navigation"
import type { Employee, VacationRequest } from "@/lib/types"
import ProtectedRoute from "@/components/auth/ProtectedRoute"

export default function DashboardPage() {
  const router = useRouter()
  const [employees, setEmployees] = useState<Employee[]>([])
  const [vacations, setVacations] = useState<VacationRequest[]>([])

  useEffect(() => {
    setEmployees(getEmployees())
    setVacations(getVacations())
  }, [])

  return (
    <ProtectedRoute allowedRoles={["ADMIN", "HR", "EMPLOYEE"]}>
      <Dashboard
        employees={employees}
        vacations={vacations}
        onNavigateEmployees={() => router.push("/employees")}
        onNavigateVacations={() => router.push("/vacations")}
        onNavigatePendingVacations={() => router.push("/vacations")}
        onAddEmployee={() => router.push("/employees")}
      />
    </ProtectedRoute>
  )
}