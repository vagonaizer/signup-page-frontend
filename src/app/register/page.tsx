"use client"
import { RegisterForm } from "@/features/auth"
import { AuthLayout } from "@/shared/ui/auth-layout"

export default function RegisterPage() {
  return (
    <AuthLayout title="Create an account" subtitle="Fill in the details below to create your account">
      <RegisterForm />
    </AuthLayout>
  )
}
