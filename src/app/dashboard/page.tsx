"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/features/auth"
import { Button } from "@/components/ui/button"
import { DashboardHeader } from "@/shared/ui/dashboard-header"
import { DashboardShell } from "@/shared/ui/dashboard-shell"

export default function DashboardPage() {
  const router = useRouter()
  const { user, isLoading, logout } = useAuth()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>
  }

  if (!user) {
    return null
  }

  return (
    <div>
      <DashboardHeader />
      <DashboardShell>
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold">Welcome, {user.display_name}</h1>
          <p className="text-muted-foreground">This is your dashboard. You can manage your account here.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border bg-card p-4">
              <h3 className="font-semibold">Account Information</h3>
              <div className="mt-2 space-y-1">
                <p className="text-sm">Username: {user.username}</p>
                <p className="text-sm">Email: {user.email}</p>
                <p className="text-sm">Email verified: {user.is_verified ? "Yes" : "No"}</p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Button variant="outline" onClick={() => logout()}>
              Logout
            </Button>
          </div>
        </div>
      </DashboardShell>
    </div>
  )
}