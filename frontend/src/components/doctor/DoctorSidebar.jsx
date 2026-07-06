import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, CalendarClock, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useDoctorAuth } from '../../context/DoctorAuthContext.jsx'
import logo from '../../assets/logo.jpg'

const links = [
  { to: '/doctor', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/doctor/appointments', label: 'My Appointments', icon: CalendarClock },
]

export default function DoctorSidebar() {
  const { doctor, logout } = useDoctorAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  function handleLogout() {
    logout()
    navigate('/doctor/login', { replace: true })
  }

  const SidebarContent = (
    <>
      <div className="flex items-center gap-3 px-5 py-5">
        <img src={logo} alt="Vijaya Clinics" className="h-10 w-10 rounded-full object-cover" />
        <div className="leading-tight">
          <p className="font-display text-base font-semibold text-white">Vijaya Clinics</p>
          <p className="text-[11px] text-teal-200">Doctor Portal</p>
        </div>
      </div>

      <nav className="mt-4 flex-1 space-y-1 px-3">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-white/15 text-white' : 'text-teal-100 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 px-5 py-4">
        <p className="mb-2 text-xs text-teal-200">Logged in as</p>
        <p className="mb-1 truncate text-sm font-medium text-white">{doctor?.name}</p>
        <p className="mb-3 truncate text-xs text-teal-200">{doctor?.designation}</p>
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-white/10 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </>
  )

  return (
    <>
      <div className="flex items-center justify-between bg-teal-800 px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Vijaya Clinics" className="h-8 w-8 rounded-full object-cover" />
          <p className="font-display text-sm font-semibold text-white">Doctor Portal</p>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="text-white" aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <div className="flex flex-col bg-teal-800 pb-4 lg:hidden">{SidebarContent}</div>}

      <aside className="hidden w-64 flex-col bg-teal-800 lg:flex">{SidebarContent}</aside>
    </>
  )
}
