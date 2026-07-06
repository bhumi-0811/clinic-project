import { useEffect, useState } from 'react'
import { Loader2, Plus, Pencil, Trash2, X, Save } from 'lucide-react'
import api from '../../utils/api.js'

const emptyForm = { category: '', question: '', answer: '', order: 0 }

export default function ManageFAQs() {
  const [faqs, setFaqs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  async function fetchFaqs() {
    setLoading(true)
    try {
      const { data } = await api.get('/faqs')
      setFaqs(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load FAQs')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFaqs()
  }, [])

  function openCreate() {
    setEditingId(null)
    setForm(emptyForm)
    setFormOpen(true)
  }

  function openEdit(faq) {
    setEditingId(faq._id)
    setForm({ category: faq.category, question: faq.question, answer: faq.answer, order: faq.order })
    setFormOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      if (editingId) {
        const { data } = await api.put(`/faqs/${editingId}`, form)
        setFaqs((prev) => prev.map((f) => (f._id === editingId ? data : f)))
      } else {
        const { data } = await api.post('/faqs', form)
        setFaqs((prev) => [...prev, data])
      }
      setFormOpen(false)
      setForm(emptyForm)
      setEditingId(null)
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save FAQ')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this FAQ permanently?')) return
    try {
      await api.delete(`/faqs/${id}`)
      setFaqs((prev) => prev.filter((f) => f._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete FAQ')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-teal-800">FAQs</h1>
          <p className="mt-1 text-sm text-ink/60">Manage the questions shown on the public FAQ page.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-full bg-teal-fade px-4 py-2 text-sm font-semibold text-white shadow-soft hover:scale-105 transition-transform"
        >
          <Plus size={16} /> Add FAQ
        </button>
      </div>

      {formOpen && (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3 rounded-2xl bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-teal-800">
              {editingId ? 'Edit FAQ' : 'New FAQ'}
            </h2>
            <button type="button" onClick={() => setFormOpen(false)} className="text-ink/40 hover:text-ink">
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              required
              placeholder="Category (e.g. Skin, Payments)"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
            <input
              type="number"
              placeholder="Order (lower shows first)"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
              className="rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
            />
          </div>
          <input
            required
            placeholder="Question"
            value={form.question}
            onChange={(e) => setForm({ ...form, question: e.target.value })}
            className="w-full rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
          />
          <textarea
            required
            rows={3}
            placeholder="Answer"
            value={form.answer}
            onChange={(e) => setForm({ ...form, answer: e.target.value })}
            className="w-full rounded-xl border border-sand-100 bg-sand-50 px-3 py-2 text-sm outline-none ring-teal-300 focus:ring-2"
          />
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-full bg-teal-fade px-4 py-2 text-sm font-semibold text-white shadow-soft disabled:opacity-60"
          >
            <Save size={16} /> {saving ? 'Saving…' : 'Save FAQ'}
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
        <div className="mt-5 space-y-3">
          {faqs.map((faq) => (
            <div key={faq._id} className="rounded-2xl bg-white p-4 shadow-card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">
                    {faq.category}
                  </span>
                  <p className="mt-2 font-semibold text-ink">{faq.question}</p>
                  <p className="mt-1 text-sm text-ink/60">{faq.answer}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => openEdit(faq)}
                    className="rounded-full p-2 text-teal-600 transition hover:bg-teal-50"
                    aria-label="Edit FAQ"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(faq._id)}
                    className="rounded-full p-2 text-red-500 transition hover:bg-red-50"
                    aria-label="Delete FAQ"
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
