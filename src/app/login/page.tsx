"use client"
import { LoginForm } from "@/features/auth"
import { AuthLayout } from "@/shared/ui/auth-layout"

export default function LoginPage() {
  return (
    <AuthLayout title="Login to your account" subtitle="Enter your email below to login to your account">
      <LoginForm />
    </AuthLayout>
  )
}