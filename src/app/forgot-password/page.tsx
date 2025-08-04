"use client"
import { AuthLayout } from "@/shared/ui/auth-layout"
import { ForgotPasswordForm } from "@/features/auth"

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email address and we'll send you a link to reset your password"
    >
      <ForgotPasswordForm />
    </AuthLayout>
  )
}
