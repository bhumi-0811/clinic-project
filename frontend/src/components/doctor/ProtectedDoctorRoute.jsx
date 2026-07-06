import { Navigate, useLocation } from 'react-router-dom'
import { useDoctorAuth } from '../../context/DoctorAuthContext.jsx'
import { Loader2 } from 'lucide-react'

export default function ProtectedDoctorRoute({ children }) {
  const { isAuthenticated, loading } = useDoctorAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sand-50">
        <Loader2 className="animate-spin text-teal-600" size={32} />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/doctor/login" state={{ from: location }} replace />
  }

  return children
}
