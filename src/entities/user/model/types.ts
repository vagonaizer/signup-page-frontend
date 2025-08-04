export interface User {
  id: string
  email: string
  username: string
  display_name: string
  is_verified: boolean
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface UserRole {
  id: string
  user_id: string
  role: string
  granted_at: string
  is_active: boolean
}

export type Role = "user" | "moderator" | "admin"
