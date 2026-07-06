import { useEffect, useState, useMemo } from 'react'
import { Loader2, Trash2, FileText, Phone, Mail, Search } from 'lucide-react'
import api from '../../utils/api.js'

const statusOptions = ['pending', 'confirmed', 'completed', 'cancelled']

const statusStyles = {
  pending: 'bg-amber-50 text-amber-600 border-amber-200',
  confirmed: 'bg-teal-50 text-teal-600 border-teal-200',
  completed: 'bg-green-50 text-green-600 border-green-200',
  cancelled: 'bg-red-50 text-red-600 border-red-200',
}

export default function ManageAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  async function fetchAppointments() {
    setLoading(true)
    try {
      const params = {}
      if (typeFilter) params.type = typeFilter
      if (statusFilter) params.status = statusFilter
      const { data } = await api.get('/appointments', { params })
      setAppointments(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load appointments')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAppointments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeFilter, statusFilter])

  const filtered = useMemo(() => {
    if (!search.trim()) return appointments
    const q = search.toLowerCase()
    return appointments.filter(
      (a) => a.name.toLowerCase().includes(q) || a.phone.includes(q) || a.email.toLowerCase().includes(q)
    )
  }, [appointments, search])

  async function handleStatusChange(id, status) {
    setUpdatingId(id)
    try {
      const { data } = await api.patch(`/appointments/${id}/status`, { status })
      setAppointments((prev) => prev.map((a) => (a._id === id ? data : a)))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status')
    } finally {
      setUpdatingId(null)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this appointment permanently?')) return
    try {
      await api.delete(`/appointments/${id}`)
      setAppointments((prev) => prev.filter((a) => a._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete appointment')
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-teal-800">Appointments</h1>
      <p className="mt-1 text-sm text-ink/60">Manage in-clinic bookings and tele-consultations.</p>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-card sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" size={16} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone or email…"
            className="w-full rounded-xl border border-sand-100 bg-sand-50 py-2 pl-9 pr-3 text-sm outline-none ring-teal-300 focus:ring-2"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
        >
          <option value="">All Types</option>
          <option value="in-clinic">In-Clinic</option>
          <option value="tele-consultation">Tele-Consultation</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
        >
          <option value="">All Statuses</option>
          {statusOptions.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="animate-spin text-teal-600" size={32} />
        </div>
      ) : error ? (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      ) : filtered.length === 0 ? (
        <p className="mt-8 text-center text-sm text-ink/50">No appointments found.</p>
      ) : (
        <div className="mt-5 space-y-3">
          {filtered.map((a) => (
            <div key={a._id} className="rounded-2xl bg-white p-4 shadow-card sm:p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-ink">{a.name}</p>
                    <span className="rounded-full bg-sand-100 px-2 py-0.5 text-xs capitalize text-ink/60">
                      {a.type.replace('-', ' ')}
                    </span>
                    {a.type === 'tele-consultation' && a.consultType && (
                      <span className="rounded-full bg-mint-50 px-2 py-0.5 text-xs text-mint-600">{a.consultType}</span>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/60">
                    <span className="flex items-center gap-1"><Phone size={12} /> {a.phone}</span>
                    <span className="flex items-center gap-1"><Mail size={12} /> {a.email}</span>
                    <span>Age {a.age} · {a.gender}</span>
                  </div>
                  <p className="mt-2 text-sm text-ink/70">{a.problem}</p>
                  <div className="mt-1.5 text-xs text-ink/50">
                    {a.type === 'in-clinic' ? (
                      <>Preferred: {a.date} at {a.time} · Doctor: {a.doctor}</>
                    ) : (
                      <>Preferred time: {a.preferredTime} · Payment: {a.paymentStatus}</>
                    )}
                  </div>
                  {a.reportUrl && (
                    <a
                      href={a.reportUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-teal-600 hover:underline"
                    >
                      <FileText size={13} /> View uploaded report
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={a.status}
                    disabled={updatingId === a._id}
                    onChange={(e) => handleStatusChange(a._id, e.target.value)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium capitalize outline-none ${statusStyles[a.status]}`}
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => handleDelete(a._id)}
                    className="rounded-full p-2 text-red-500 transition hover:bg-red-50"
                    aria-label="Delete appointment"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
