import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

export const ADMIN_TOKEN_KEY = 'vijaya_admin_token'
export const DOCTOR_TOKEN_KEY = 'vijaya_doctor_token'

// Admin and Doctor portals are separate logins. Rather than relying on a single
// shared default header (which would conflict if both were logged in in the same
// browser), each request picks the right token based on which portal the person
// is currently viewing.
api.interceptors.request.use((config) => {
  const path = window.location.pathname
  let token = null

  if (path.startsWith('/doctor')) {
    token = localStorage.getItem(DOCTOR_TOKEN_KEY)
  } else if (path.startsWith('/admin')) {
    token = localStorage.getItem(ADMIN_TOKEN_KEY)
  }

  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// If a protected admin/doctor request comes back unauthorized (expired/invalid token),
// broadcast an event so the relevant AuthContext can log the user out cleanly.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || ''
    if (error.response?.status === 401 && url.includes('/admin')) {
      window.dispatchEvent(new Event('vijaya-admin-unauthorized'))
    }
    if (error.response?.status === 401 && url.includes('/doctor')) {
      window.dispatchEvent(new Event('vijaya-doctor-unauthorized'))
    }
    return Promise.reject(error)
  }
)

export default api
