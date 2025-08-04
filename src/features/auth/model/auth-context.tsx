"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { authApi } from "@/api/auth"
import type { User, TokenPair } from "@/entities/user"
import { STORAGE_KEYS } from "@/config/api"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, username: string, displayName: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const accessToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
        if (accessToken) {
          const userData = await authApi.getCurrentUser()
          setUser(userData)
        }
      } catch (error) {
        console.error("Failed to get current user:", error)
        localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const storeTokens = (tokens: TokenPair) => {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.access_token)
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refresh_token)
  }

  const login = async (email: string, password: string) => {
    const { user, tokens } = await authApi.login({ email, password })
    storeTokens(tokens)
    setUser(user)
  }

  const register = async (email: string, username: string, displayName: string, password: string) => {
    const { user } = await authApi.register({ email, username, display_name: displayName, password })
    // After registration, we need to login
    await login(email, password)
    return user
  }

  const logout = async () => {
    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
    if (refreshToken) {
      try {
        await authApi.logout(refreshToken)
      } catch (error) {
        console.error("Error during logout:", error)
      }
    }

    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
