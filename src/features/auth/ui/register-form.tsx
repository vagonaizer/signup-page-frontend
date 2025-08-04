"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "../model/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, Check, X, Eye, EyeOff } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function RegisterForm() {
  const router = useRouter()
  const { register } = useAuth()
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    displayName: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Проверка сложности пароля
  const getPasswordStrength = (password: string) => {
    const checks = {
      length: password.length >= 12,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      numbers: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    }
    return checks
  }

  const passwordChecks = getPasswordStrength(formData.password)
  const isPasswordStrong = Object.values(passwordChecks).every(Boolean)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (!isPasswordStrong) {
      setError("Password does not meet security requirements")
      return
    }

    setIsLoading(true)

    try {
      await register(formData.email, formData.username, formData.displayName, formData.password)
      router.push("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to register")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mt-6">
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="m@example.com"
            required
            className="mt-1"
            disabled={isLoading}
          />
        </div>

        <div>
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            placeholder="johndoe"
            required
            minLength={3}
            maxLength={30}
            className="mt-1"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">3-30 characters, letters, numbers, and underscores only</p>
        </div>

        <div>
          <Label htmlFor="displayName">Display Name</Label>
          <Input
            id="displayName"
            name="displayName"
            type="text"
            value={formData.displayName}
            onChange={handleChange}
            placeholder="John Doe"
            required
            minLength={1}
            maxLength={100}
            className="mt-1"
            disabled={isLoading}
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <div className="relative mt-1">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              required
              className="pr-10"
              placeholder="Create a strong password"
              disabled={isLoading}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
            </button>
          </div>

          {/* Индикатор сложности пароля */}
          {formData.password && (
            <div className="mt-2 space-y-1">
              <div className="flex items-center text-xs">
                {passwordChecks.length ? (
                  <Check className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <X className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span className={passwordChecks.length ? "text-green-600" : "text-red-600"}>
                  At least 12 characters
                </span>
              </div>
              <div className="flex items-center text-xs">
                {passwordChecks.uppercase ? (
                  <Check className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <X className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span className={passwordChecks.uppercase ? "text-green-600" : "text-red-600"}>
                  Uppercase letters (A-Z)
                </span>
              </div>
              <div className="flex items-center text-xs">
                {passwordChecks.lowercase ? (
                  <Check className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <X className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span className={passwordChecks.lowercase ? "text-green-600" : "text-red-600"}>
                  Lowercase letters (a-z)
                </span>
              </div>
              <div className="flex items-center text-xs">
                {passwordChecks.numbers ? (
                  <Check className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <X className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span className={passwordChecks.numbers ? "text-green-600" : "text-red-600"}>Numbers (0-9)</span>
              </div>
              <div className="flex items-center text-xs">
                {passwordChecks.special ? (
                  <Check className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <X className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span className={passwordChecks.special ? "text-green-600" : "text-red-600"}>
                  Special characters (!@#$%^&*)
                </span>
              </div>
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <div className="relative mt-1">
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="pr-10"
              disabled={isLoading}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4 text-gray-400" />
              ) : (
                <Eye className="h-4 w-4 text-gray-400" />
              )}
            </button>
          </div>
          {formData.confirmPassword && formData.password !== formData.confirmPassword && (
            <p className="text-xs text-red-600 mt-1">Passwords do not match</p>
          )}
        </div>

        <Button type="submit" className="w-full mt-6" disabled={isLoading || !isPasswordStrong}>
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Login
        </Link>
      </p>
    </div>
  )
}
