"use client"

import { useAuthStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function ProtectedRoute({
  children,
  allowedRoles,
}: {
  children: React.ReactNode
  allowedRoles: string[]
}) {
  const { user } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/login")
    } else if (user.role && !allowedRoles.includes(user.role)) {
      router.push("/dashboard")
    }
  }, [user, allowedRoles, router])

  if (!user || !user.role || !allowedRoles.includes(user.role)) {
    return null
  }

  return <>{children}</>
}