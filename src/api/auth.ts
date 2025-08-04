import { API_CONFIG } from "@/config/api"
import type { User } from "@/entities/user"
import type {
  TokenPair,
  LoginRequest,
  RegisterRequest,
  ChangePasswordRequest,
  ResetPasswordRequest,
} from "@/entities/auth"

// Helper function to handle API responses
async function handleResponse<T>(response: Response): Promise<T> {
  console.log(`🌐 API Response: ${response.status} ${response.statusText}`)
  console.log(`🔗 URL: ${response.url}`)
  console.log(`📋 Headers:`, Object.fromEntries(response.headers.entries()))

  if (!response.ok) {
    const errorText = await response.text()
    console.error(`❌ API Error: ${errorText}`)

    let errorData
    try {
      errorData = JSON.parse(errorText)
    } catch {
      errorData = { message: errorText || response.statusText }
    }

    const errorMessage = errorData.message || errorData.error || response.statusText
    throw new Error(errorMessage)
  }

  const data = await response.json()
  console.log("✅ API Success:", data)
  return data
}

// Helper function to get headers with auth token
function getAuthHeaders(): HeadersInit {
  const accessToken = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null
  return {
    "Content-Type": "application/json",
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  }
}

export const authApi = {
  async login(data: LoginRequest): Promise<{ user: User; tokens: TokenPair }> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGIN}`
    console.log("🔐 Attempting login to:", url)
    console.log("📤 Login data:", { email: data.email })

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return handleResponse(response)
  },

  async register(data: RegisterRequest): Promise<{ user: User; message: string }> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REGISTER}`
    console.log("📝 Attempting register to:", url)
    console.log("📤 Register data:", {
      email: data.email,
      username: data.username,
      display_name: data.display_name,
    })

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return handleResponse(response)
  },

  async logout(refreshToken: string): Promise<{ message: string }> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGOUT}`
    const response = await fetch(url, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ refresh_token: refreshToken }),
    })
    return handleResponse(response)
  },

  async refreshToken(refreshToken: string): Promise<TokenPair> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REFRESH}`
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
    })
    return handleResponse(response)
  },

  async getCurrentUser(): Promise<User> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.ME}`
    const response = await fetch(url, {
      headers: getAuthHeaders(),
    })
    return handleResponse(response)
  },

  async changePassword(data: ChangePasswordRequest): Promise<{ message: string }> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.CHANGE_PASSWORD}`
    const response = await fetch(url, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    })
    return handleResponse(response)
  },

  async initiatePasswordReset(email: string): Promise<{ message: string }> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.RESET_PASSWORD}`
    console.log("🔄 Attempting password reset to:", url)
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
    return handleResponse(response)
  },

  async resetPassword(data: ResetPasswordRequest): Promise<{ message: string }> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.RESET_PASSWORD_CONFIRM}`
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    return handleResponse(response)
  },

  async verifyEmail(token: string): Promise<{ message: string }> {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.VERIFY_EMAIL}`
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
    return handleResponse(response)
  },
}
