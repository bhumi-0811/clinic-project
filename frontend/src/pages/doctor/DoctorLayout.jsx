import { Outlet } from 'react-router-dom'
import DoctorSidebar from '../../components/doctor/DoctorSidebar.jsx'

export default function DoctorLayout() {
  return (
    <div className="flex min-h-screen bg-sand-50">
      <DoctorSidebar />
      <main className="flex-1 overflow-x-hidden p-4 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}
