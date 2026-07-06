import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarClock, Clock, CheckCircle2, Loader2, Phone } from 'lucide-react'
import api from '../../utils/api.js'

const statusStyles = {
  pending: 'bg-amber-50 text-amber-600',
  confirmed: 'bg-teal-50 text-teal-600',
  completed: 'bg-green-50 text-green-600',
  cancelled: 'bg-red-50 text-red-600',
}

export default function DoctorDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchStats() {
      try {
        const { data } = await api.get('/doctor/stats')
        setStats(data)
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load your dashboard')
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

  const cards = [
    { label: 'Total Appointments', value: stats.total, icon: CalendarClock, color: 'bg-teal-fade' },
    { label: 'Pending', value: stats.pending, icon: Clock, color: 'bg-gradient-to-br from-amber-500 to-amber-400' },
    { label: 'Confirmed', value: stats.confirmed, icon: CalendarClock, color: 'bg-gradient-to-br from-mint-500 to-mint-400' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'bg-gradient-to-br from-green-500 to-green-400' },
  ]

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-teal-800">Overview</h1>
      <p className="mt-1 text-sm text-ink/60">Your appointments at a glance.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl bg-white p-5 shadow-card"
          >
            <div className={`mb-3 inline-flex rounded-xl ${c.color} p-3 text-white`}>
              <c.icon size={20} />
            </div>
            <p className="text-2xl font-semibold text-ink">{c.value}</p>
            <p className="mt-1 text-sm text-ink/60">{c.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-white p-5 shadow-card">
        <h2 className="mb-4 font-display text-lg font-semibold text-teal-800">Today's Appointments</h2>
        {stats.todayAppointments.length === 0 ? (
          <p className="text-sm text-ink/50">No appointments scheduled for today.</p>
        ) : (
          <div className="space-y-3">
            {stats.todayAppointments.map((a) => (
              <div key={a._id} className="flex flex-col justify-between gap-2 rounded-xl bg-sand-50 p-3 sm:flex-row sm:items-center">
                <div>
                  <p className="font-medium text-ink">{a.name}</p>
                  <p className="flex items-center gap-1 text-xs text-ink/60">
                    <Phone size={12} /> {a.phone} · {a.type === 'in-clinic' ? `${a.date} at ${a.time}` : a.preferredTime}
                  </p>
                </div>
                <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[a.status]}`}>
                  {a.status}
                </span>
              </div>
            ))}
          </div>
        )}
        <Link to="/doctor/appointments" className="mt-4 inline-block text-sm font-medium text-teal-600 hover:underline">
          View all my appointments →
        </Link>
      </div>
    </div>
  )
}
