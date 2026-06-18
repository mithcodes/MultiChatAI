// Central API configuration
// All backend URLs are read from environment variables (.env)
// Vite requires frontend env vars to be prefixed with VITE_

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const API = {
  // Auth endpoints
  CREATE_ACCOUNT: `${API_BASE}/auth/signup`,
  LOGIN:          `${API_BASE}/auth/signin`,
  LOGOUT:         `${API_BASE}/auth/signout`,
  GOOGLE_AUTH:    `${API_BASE}/auth/google`,

  // Base URL (for custom calls)
  BASE: API_BASE,
}
