import type React from "react"

interface DashboardShellProps {
  children: React.ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="container flex-1 items-start md:grid md:gap-6 lg:gap-10 py-8">
      <main className="w-full">{children}</main>
    </div>
  )
}