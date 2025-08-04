export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
  ENDPOINTS: {
    AUTH: {
      LOGIN: "/api/auth/login", // ← Возвращаем /api
      REGISTER: "/api/auth/register", // ← Возвращаем /api
      LOGOUT: "/api/auth/logout",
      REFRESH: "/api/auth/refresh",
      ME: "/api/auth/me",
      CHANGE_PASSWORD: "/api/auth/change-password",
      RESET_PASSWORD: "/api/auth/reset-password",
      RESET_PASSWORD_CONFIRM: "/api/auth/reset-password/confirm",
      VERIFY_EMAIL: "/api/auth/verify-email",
      VALIDATE: "/api/auth/validate",
    },
    USERS: {
      ROLES: (userId: string) => `/api/auth/users/${userId}/roles`,
      REVOKE_ROLE: (userId: string, role: string) => `/api/auth/users/${userId}/roles/${role}`,
    },
  },
} as const

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
} as const

// Отладка
console.log("🔧 API_CONFIG.BASE_URL:", API_CONFIG.BASE_URL)
console.log("🔧 Full login URL:", `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGIN}`)
console.log("🔧 Full register URL:", `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REGISTER}`)
console.log("🔧 Full reset-password URL:", `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.RESET_PASSWORD}`)
