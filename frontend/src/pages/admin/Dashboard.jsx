import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CalendarClock,
  Star,
  Mail,
  HelpCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
} from 'lucide-react'
import api from '../../utils/api.js'

const statCards = [
  {
    key: 'appointments',
    label: 'Total Appointments',
    icon: CalendarClock,
    color: 'bg-teal-fade',
    getValue: (s) => s.appointments.total,
    to: '/admin/appointments',
  },
  {
    key: 'pendingAppointments',
    label: 'Pending Appointments',
    icon: Clock,
    color: 'bg-gradient-to-br from-amber-500 to-amber-400',
    getValue: (s) => s.appointments.pending,
    to: '/admin/appointments',
  },
  {
    key: 'reviews',
    label: 'Reviews Awaiting Approval',
    icon: Star,
    color: 'bg-gradient-to-br from-mint-500 to-mint-400',
    getValue: (s) => s.reviews.pending,
    to: '/admin/reviews',
  },
  {
    key: 'messages',
    label: 'Unread Messages',
    icon: Mail,
    color: 'bg-gradient-to-br from-rose-500 to-rose-400',
    getValue: (s) => s.messages.unread,
    to: '/admin/messages',
  },
]

const statusStyles = {
  pending: 'bg-amber-50 text-amber-600',
  confirmed: 'bg-teal-50 text-teal-600',
  completed: 'bg-green-50 text-green-600',
  cancelled: 'bg-red-50 text-red-600',
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchStats() {
      try {
        const { data } = await api.get('/admin/stats')
        setStats(data)
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load dashboard stats')
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="animate-spin text-teal-600" size={32} />
      </div>
    )
  }

  if (error) {
    return <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-teal-800">Overview</h1>
      <p className="mt-1 text-sm text-ink/60">A quick snapshot of what's happening at the clinic.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              to={card.to}
              className="block rounded-2xl bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className={`mb-3 inline-flex rounded-xl ${card.color} p-3 text-white`}>
                <card.icon size={20} />
              </div>
              <p className="text-2xl font-semibold text-ink">{card.getValue(stats)}</p>
              <p className="mt-1 text-sm text-ink/60">{card.label}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-card lg:col-span-2">
          <h2 className="mb-4 font-display text-lg font-semibold text-teal-800">Recent Appointments</h2>
          {stats.recentAppointments.length === 0 ? (
            <p className="text-sm text-ink/50">No appointments yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-left text-sm">
                <thead>
                  <tr className="border-b border-sand-100 text-ink/50">
                    <th className="py-2 pr-4 font-medium">Patient</th>
                    <th className="py-2 pr-4 font-medium">Type</th>
                    <th className="py-2 pr-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentAppointments.map((a) => (
                    <tr key={a._id} className="border-b border-sand-50 last:border-0">
                      <td className="py-2.5 pr-4 font-medium text-ink">{a.name}</td>
                      <td className="py-2.5 pr-4 capitalize text-ink/70">{a.type.replace('-', ' ')}</td>
                      <td className="py-2.5 pr-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[a.status]}`}>
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Link to="/admin/appointments" className="mt-4 inline-block text-sm font-medium text-teal-600 hover:underline">
            View all appointments →
          </Link>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-card">
          <h2 className="mb-4 font-display text-lg font-semibold text-teal-800">Appointment Breakdown</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-ink/70"><Clock size={15} className="text-amber-500" /> Pending</span>
              <span className="font-semibold text-ink">{stats.appointments.pending}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-ink/70"><CheckCircle2 size={15} className="text-teal-500" /> Confirmed</span>
              <span className="font-semibold text-ink">{stats.appointments.confirmed}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-ink/70"><CheckCircle2 size={15} className="text-green-500" /> Completed</span>
              <span className="font-semibold text-ink">{stats.appointments.completed}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-ink/70"><XCircle size={15} className="text-red-500" /> Cancelled</span>
              <span className="font-semibold text-ink">{stats.appointments.cancelled}</span>
            </li>
            <li className="mt-3 flex items-center justify-between border-t border-sand-100 pt-3">
              <span className="text-ink/70">In-Clinic</span>
              <span className="font-semibold text-ink">{stats.appointments.inClinic}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-ink/70">Tele-Consultation</span>
              <span className="font-semibold text-ink">{stats.appointments.teleConsultation}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 text-xs text-ink/40">
        <HelpCircle size={14} />
        Total FAQs published: {stats.faqs.total} · Total reviews: {stats.reviews.total} · Total messages: {stats.messages.total}
      </div>
    </div>
  )
}
