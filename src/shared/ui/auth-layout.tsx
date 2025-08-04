import type React from "react"
import { HalftoneWaveCanvas } from "./halftone-wave-canvas"

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen">
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="mb-8">
            <div className="flex items-center space-x-2">
              <div className="rounded-md bg-black p-2">
                <span className="text-white">📋</span>
              </div>
              <h2 className="text-xl font-semibold">vladimirfedunov</h2>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-bold leading-9 tracking-tight">{title}</h2>
            <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
      <div className="relative hidden w-0 flex-1 lg:block">
        <HalftoneWaveCanvas />
      </div>
    </div>
  )
}
