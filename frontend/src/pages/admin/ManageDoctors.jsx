import { useEffect, useState } from 'react'
import { Loader2, Plus, Pencil, Trash2, X, Save, Power, KeyRound } from 'lucide-react'
import api from '../../utils/api.js'

const emptyForm = { name: '', username: '', password: '', designation: '', specializations: '', phone: '', email: '' }

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  async function fetchDoctors() {
    setLoading(true)
    try {
      const { data } = await api.get('/admin/doctors')
      setDoctors(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load doctors')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  function openCreate() {
    setEditingId(null)
    setForm(emptyForm)
    setFormOpen(true)
  }

  function openEdit(doc) {
    setEditingId(doc._id)
    setForm({
      name: doc.name,
      username: doc.username,
      password: '',
      designation: doc.designation || '',
      specializations: (doc.specializations || []).join(', '),
      phone: doc.phone || '',
      email: doc.email || '',
    })
    setFormOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        name: form.name,
        designation: form.designation,
        specializations: form.specializations
          ? form.specializations.split(',').map((s) => s.trim()).filter(Boolean)
          : [],
        phone: form.phone,
        email: form.email,
      }
      if (editingId) {
        if (form.password) payload.password = form.password
        const { data } = await api.patch(`/admin/doctors/${editingId}`, payload)
        setDoctors((prev) => prev.map((d) => (d._id === editingId ? data : d)))
      } else {
        const { data } = await api.post('/admin/doctors', {
          ...payload,
          username: form.username,
          password: form.password,
        })
        setDoctors((prev) => [{ ...data, _id: data.id }, ...prev])
      }
      setFormOpen(false)
      setForm(emptyForm)
      setEditingId(null)
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save doctor account')
    } finally {
      setSaving(false)
    }
  }

  async function toggleActive(doc) {
    try {
      const { data } = await api.patch(`/admin/doctors/${doc._id}`, { active: !doc.active })
      setDoctors((prev) => prev.map((d) => (d._id === doc._id ? data : d)))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update doctor')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this doctor account permanently? Their past appointments will remain but they will lose portal access.')) return
    try {
      await api.delete(`/admin/doctors/${id}`)
      setDoctors((prev) => prev.filter((d) => d._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete doctor')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-teal-800">Doctors</h1>
          <p className="mt-1 text-sm text-ink/60">
            Manage Doctor Portal accounts. The <span className="font-medium">name</span> here must match the
            "Preferred Doctor" used on appointment bookings.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex shrink-0 items-center gap-2 rounded-full bg-teal-fade px-4 py-2 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-105"
        >
          <Plus size={16} /> Add Doctor
        </button>
      </div>

      {formOpen && (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3 rounded-2xl bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-teal-800">
              {editingId ? 'Edit Doctor' : 'New Doctor'}
            </h2>
            <button type="button" onClick={() => setFormOpen(false)} className="text-ink/40 hover:text-ink">
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              required
              placeholder="Full name (e.g. Dr. Amit Nikam)"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
            <input
              required
              disabled={Boolean(editingId)}
              placeholder="Username (for portal login)"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2 disabled:opacity-50"
            />
            <input
              type="password"
              required={!editingId}
              placeholder={editingId ? 'New password (leave blank to keep)' : 'Password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
            <input
              placeholder="Designation (e.g. Consultant Dermatologist)"
              value={form.designation}
              onChange={(e) => setForm({ ...form, designation: e.target.value })}
              className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
          </div>
          <input
            placeholder="Specializations, comma separated"
            value={form.specializations}
            onChange={(e) => setForm({ ...form, specializations: e.target.value })}
            className="w-full rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
          />
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-full bg-teal-fade px-4 py-2 text-sm font-semibold text-white shadow-soft disabled:opacity-60"
          >
            <Save size={16} /> {saving ? 'Saving…' : 'Save Doctor'}
          </button>
        </form>
      )}

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="animate-spin text-teal-600" size={32} />
        </div>
      ) : error ? (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {doctors.map((doc) => (
            <div key={doc._id} className="rounded-2xl bg-white p-5 shadow-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-ink">{doc.name}</p>
                  <p className="text-sm text-ink/60">{doc.designation}</p>
                  <p className="mt-1 text-xs text-ink/40">@{doc.username}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    doc.active ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'
                  }`}
                >
                  {doc.active ? 'Active' : 'Deactivated'}
                </span>
              </div>
              {doc.specializations?.length > 0 && (
                <p className="mt-2 text-xs text-ink/60">{doc.specializations.join(', ')}</p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => openEdit(doc)}
                  className="flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-700 hover:bg-teal-100"
                >
                  <Pencil size={13} /> Edit
                </button>
                <button
                  onClick={() => toggleActive(doc)}
                  className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-100"
                >
                  <Power size={13} /> {doc.active ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => handleDelete(doc._id)}
                  className="flex items-center gap-1 rounded-full bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100"
                >
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          ))}
          {doctors.length === 0 && (
            <p className="col-span-full flex items-center gap-2 text-sm text-ink/50">
              <KeyRound size={14} /> No doctor accounts yet — add one above.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
