import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api, { DOCTOR_TOKEN_KEY } from '../utils/api.js'

const DoctorAuthContext = createContext(null)

export function DoctorAuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(DOCTOR_TOKEN_KEY))
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) localStorage.setItem(DOCTOR_TOKEN_KEY, token)
    else localStorage.removeItem(DOCTOR_TOKEN_KEY)
  }, [token])

  useEffect(() => {
    let cancelled = false
    async function checkAuth() {
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const { data } = await api.get('/doctor/me')
        if (!cancelled) setDoctor(data.doctor)
      } catch {
        if (!cancelled) {
          setToken(null)
          setDoctor(null)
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
    setDoctor(null)
  }, [])

  useEffect(() => {
    window.addEventListener('vijaya-doctor-unauthorized', logout)
    return () => window.removeEventListener('vijaya-doctor-unauthorized', logout)
  }, [logout])

  const login = useCallback(async (username, password) => {
    const { data } = await api.post('/doctor/login', { username, password })
    setToken(data.token)
    setDoctor(data.doctor)
    return data.doctor
  }, [])

  const value = {
    doctor,
    isAuthenticated: Boolean(token && doctor),
    loading,
    login,
    logout,
  }

  return <DoctorAuthContext.Provider value={value}>{children}</DoctorAuthContext.Provider>
}

export function useDoctorAuth() {
  const ctx = useContext(DoctorAuthContext)
  if (!ctx) throw new Error('useDoctorAuth must be used within a DoctorAuthProvider')
  return ctx
}
