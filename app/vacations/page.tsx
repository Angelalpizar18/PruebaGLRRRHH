"use client"

import { useEffect, useState } from "react"
import { VacationsTab } from "@/components/vacations-tab"
import { getEmployees, getVacations, addVacation, updateVacationStatus, deleteVacation } from "@/lib/store"
import { VacationModal, DeleteModal } from "@/components/modals/modals"
import type { Employee, VacationRequest } from "@/lib/types"
import ProtectedRoute from "@/components/auth/ProtectedRoute"

export default function VacationsPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [vacations, setVacations] = useState<VacationRequest[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; vacation: VacationRequest | null }>({
    open: false,
    vacation: null,
  })

  useEffect(() => {
    refreshData()
  }, [])

  function refreshData() {
    setEmployees(getEmployees())
    setVacations(getVacations())
  }

  function handleAddVacation(data: any) {
    addVacation(data)
    refreshData()
    setIsModalOpen(false)
  }

  function handleUpdateStatus(id: string, status: "approved" | "rejected") {
    updateVacationStatus(id, status)
    refreshData()
  }

  function handleDeleteVacation(vacation: VacationRequest) {
    deleteVacation(vacation.id)
    refreshData()
    setDeleteModal({ open: false, vacation: null })
  }

  return (
    <ProtectedRoute allowedRoles={["ADMIN", "HR", "EMPLOYEE"]}>
      <div className="h-full">
        <VacationsTab
          employees={employees}
          vacations={vacations}
          onAddVacation={() => setIsModalOpen(true)}
          onUpdateStatus={handleUpdateStatus}
          onDeleteVacation={(v) => setDeleteModal({ open: true, vacation: v })}
        />

        <VacationModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          employees={employees}
          onSubmit={handleAddVacation}
        />

        <DeleteModal
          open={deleteModal.open}
          onClose={() => setDeleteModal({ open: false, vacation: null })}
          onConfirm={() => deleteModal.vacation && handleDeleteVacation(deleteModal.vacation)}
          message="¿Estás seguro de que deseas eliminar esta solicitud de ausencia? Esta acción no se puede deshacer."
        />
      </div>
    </ProtectedRoute>
  )
}