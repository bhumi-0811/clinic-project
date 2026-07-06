import { Outlet } from 'react-router-dom'
import AdminSidebar from '../../components/admin/AdminSidebar.jsx'

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-sand-50">
      <AdminSidebar />
      <main className="flex-1 overflow-x-hidden p-4 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}
