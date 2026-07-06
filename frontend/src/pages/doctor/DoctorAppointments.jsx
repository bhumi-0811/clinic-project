import { useEffect, useState } from 'react'
import { Loader2, Phone, Mail, FileText, ChevronDown, ChevronUp, Save, Search } from 'lucide-react'
import api from '../../utils/api.js'

const statusOptions = ['pending', 'confirmed', 'completed', 'cancelled']

const statusStyles = {
  pending: 'bg-amber-50 text-amber-600 border-amber-200',
  confirmed: 'bg-teal-50 text-teal-600 border-teal-200',
  completed: 'bg-green-50 text-green-600 border-green-200',
  cancelled: 'bg-red-50 text-red-600 border-red-200',
}

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState(null)

  async function fetchAppointments() {
    setLoading(true)
    try {
      const params = {}
      if (statusFilter) params.status = statusFilter
      const { data } = await api.get('/doctor/appointments', { params })
      setAppointments(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load your appointments')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAppointments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter])

  const filtered = appointments.filter((a) => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return a.name.toLowerCase().includes(q) || a.phone.includes(q)
  })

  function handleUpdated(updated) {
    setAppointments((prev) => prev.map((a) => (a._id === updated._id ? updated : a)))
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-teal-800">My Appointments</h1>
      <p className="mt-1 text-sm text-ink/60">Review patients and record diagnosis, prescription &amp; notes.</p>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-card sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/30" size={16} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or phone…"
            className="w-full rounded-xl border border-sand-100 bg-sand-50 py-2 pl-9 pr-3 text-sm outline-none ring-teal-300 focus:ring-2"
          />
        </div>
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
            <AppointmentRow
              key={a._id}
              appointment={a}
              expanded={expandedId === a._id}
              onToggle={() => setExpandedId(expandedId === a._id ? null : a._id)}
              onUpdated={handleUpdated}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function AppointmentRow({ appointment: a, expanded, onToggle, onUpdated }) {
  const [status, setStatus] = useState(a.status)
  const [diagnosis, setDiagnosis] = useState(a.diagnosis || '')
  const [prescription, setPrescription] = useState(a.prescription || '')
  const [doctorNotes, setDoctorNotes] = useState(a.doctorNotes || '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function handleSave() {
    setSaving(true)
    setSaved(false)
    try {
      const { data } = await api.patch(`/doctor/appointments/${a._id}`, {
        status,
        diagnosis,
        prescription,
        doctorNotes,
      })
      onUpdated(data)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save consultation details')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="rounded-2xl bg-white shadow-card">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-3 p-4 text-left sm:p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-ink">{a.name}</p>
            <span className="rounded-full bg-sand-100 px-2 py-0.5 text-xs capitalize text-ink/60">
              {a.type.replace('-', ' ')}
            </span>
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[a.status]}`}>
              {a.status}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/60">
            <span className="flex items-center gap-1"><Phone size={12} /> {a.phone}</span>
            <span className="flex items-center gap-1"><Mail size={12} /> {a.email}</span>
            <span>Age {a.age} · {a.gender}</span>
          </div>
        </div>
        {expanded ? <ChevronUp className="shrink-0 text-ink/40" size={20} /> : <ChevronDown className="shrink-0 text-ink/40" size={20} />}
      </button>

      {expanded && (
        <div className="border-t border-sand-100 p-4 sm:p-5">
          <p className="text-sm text-ink/70"><span className="font-medium text-ink">Concern: </span>{a.problem}</p>
          <div className="mt-1 text-xs text-ink/50">
            {a.type === 'in-clinic' ? (
              <>Preferred: {a.date} at {a.time}</>
            ) : (
              <>Preferred time: {a.preferredTime} · Consult type: {a.consultType}</>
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

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink/60">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
              >
                {statusOptions.map((s) => (
                  <option key={s} value={s} className="capitalize">
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-ink/60">Diagnosis</label>
              <input
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="e.g. Fungal infection — tinea corporis"
                className="w-full rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
              />
            </div>
          </div>

          <div className="mt-3">
            <label className="mb-1 block text-xs font-medium text-ink/60">Prescription</label>
            <textarea
              rows={3}
              value={prescription}
              onChange={(e) => setPrescription(e.target.value)}
              placeholder="Medicines, dosage & duration…"
              className="w-full rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
          </div>

          <div className="mt-3">
            <label className="mb-1 block text-xs font-medium text-ink/60">Clinical Notes (internal)</label>
            <textarea
              rows={2}
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              placeholder="Notes for your own records — not shown to the patient"
              className="w-full rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 rounded-full bg-teal-fade px-4 py-2 text-sm font-semibold text-white shadow-soft disabled:opacity-60"
            >
              <Save size={16} /> {saving ? 'Saving…' : 'Save Consultation'}
            </button>
            {saved && <span className="text-sm font-medium text-green-600">Saved ✓</span>}
          </div>
        </div>
      )}
    </div>
  )
}
