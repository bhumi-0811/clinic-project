import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api, { ADMIN_TOKEN_KEY } from '../utils/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY))
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) localStorage.setItem(ADMIN_TOKEN_KEY, token)
    else localStorage.removeItem(ADMIN_TOKEN_KEY)
  }, [token])

  // On first load, verify the stored token is still valid
  useEffect(() => {
    let cancelled = false
    async function checkAuth() {
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const { data } = await api.get('/admin/me')
        if (!cancelled) setAdmin(data.admin)
      } catch {
        if (!cancelled) {
          setToken(null)
          setAdmin(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    checkAuth()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    setAdmin(null)
  }, [])

  useEffect(() => {
    window.addEventListener('vijaya-admin-unauthorized', logout)
    return () => window.removeEventListener('vijaya-admin-unauthorized', logout)
  }, [logout])

  const login = useCallback(async (username, password) => {
    const { data } = await api.post('/admin/login', { username, password })
    setToken(data.token)
    setAdmin(data.admin)
    return data.admin
  }, [])

  const value = {
    admin,
    isAuthenticated: Boolean(token && admin),
    loading,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
