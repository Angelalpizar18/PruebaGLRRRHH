"use client"

import { useState, useEffect } from "react"
import ProtectedRoute from "@/components/auth/ProtectedRoute"
import { EmployeesTab } from "@/components/employees-tab"
import { getEmployees, addEmployee, updateEmployee, deleteEmployee } from "@/lib/store"
import { EmployeeModal, DeleteModal } from "@/components/modals/modals"
import type { Employee } from "@/lib/types"

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; employee: Employee | null }>({
    open: false,
    employee: null,
  })

  useEffect(() => {
    refreshData()
  }, [])

  function refreshData() {
    setEmployees(getEmployees())
  }

  function handleAddEmployee(data: any) {
    if (editingEmployee) {
      updateEmployee(editingEmployee.id, data)
    } else {
      addEmployee(data)
    }
    refreshData()
    setIsModalOpen(false)
    setEditingEmployee(null)
  }

  function handleEditEmployee(emp: Employee) {
    setEditingEmployee(emp)
    setIsModalOpen(true)
  }

  function handleToggleStatus(emp: Employee) {
    updateEmployee(emp.id, { status: emp.status === "active" ? "inactive" : "active" })
    refreshData()
  }

  function handleDeleteConfirm(emp: Employee) {
    deleteEmployee(emp.id)
    refreshData()
    setDeleteModal({ open: false, employee: null })
  }

  return (
    <ProtectedRoute allowedRoles={["HR", "ADMIN"]}>
      <div className="h-full">
        <EmployeesTab
          employees={employees}
          onAddEmployee={() => { setEditingEmployee(null); setIsModalOpen(true) }}
          onEditEmployee={handleEditEmployee}
          onToggleStatus={handleToggleStatus}
          onDeleteEmployee={(emp) => setDeleteModal({ open: true, employee: emp })}
        />

        <EmployeeModal
          open={isModalOpen}
          onClose={() => { setIsModalOpen(false); setEditingEmployee(null) }}
          initialData={editingEmployee}
          onSubmit={handleAddEmployee}
        />

        <DeleteModal
          open={deleteModal.open}
          onClose={() => setDeleteModal({ open: false, employee: null })}
          onConfirm={() => deleteModal.employee && handleDeleteConfirm(deleteModal.employee)}
          message={`¿Estás seguro de que deseas eliminar a ${deleteModal.employee ? `${deleteModal.employee.firstName} ${deleteModal.employee.lastName}` : "este colaborador"}? Esta acción no se puede deshacer.`}
        />
      </div>
    </ProtectedRoute>
  )
}