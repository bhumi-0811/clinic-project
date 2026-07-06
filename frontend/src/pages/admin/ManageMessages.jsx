import { useEffect, useState } from 'react'
import { Loader2, Mail, MailOpen, Trash2, Phone } from 'lucide-react'
import api from '../../utils/api.js'

export default function ManageMessages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchMessages() {
    setLoading(true)
    try {
      const { data } = await api.get('/contact')
      setMessages(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load messages')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  async function toggleRead(id, read) {
    try {
      const { data } = await api.patch(`/contact/${id}/read`, { read: !read })
      setMessages((prev) => prev.map((m) => (m._id === id ? data : m)))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update message')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this message permanently?')) return
    try {
      await api.delete(`/contact/${id}`)
      setMessages((prev) => prev.filter((m) => m._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete message')
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-teal-800">Contact Messages</h1>
      <p className="mt-1 text-sm text-ink/60">Messages submitted from the public Contact page.</p>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="animate-spin text-teal-600" size={32} />
        </div>
      ) : error ? (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      ) : messages.length === 0 ? (
        <p className="mt-8 text-center text-sm text-ink/50">No messages yet.</p>
      ) : (
        <div className="mt-5 space-y-3">
          {messages.map((m) => (
            <div
              key={m._id}
              className={`rounded-2xl p-4 shadow-card sm:p-5 ${m.read ? 'bg-white' : 'bg-teal-50/60'}`}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-ink">{m.name}</p>
                    {!m.read && (
                      <span className="rounded-full bg-teal-600 px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                        New
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/60">
                    <span className="flex items-center gap-1"><Mail size={12} /> {m.email}</span>
                    <span className="flex items-center gap-1"><Phone size={12} /> {m.phone}</span>
                    <span>{new Date(m.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="mt-2 text-sm text-ink/70">{m.message}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleRead(m._id, m.read)}
                    className="flex items-center gap-1 rounded-full bg-sand-100 px-3 py-1.5 text-xs font-medium text-ink/70 hover:bg-sand-100/70"
                  >
                    {m.read ? <Mail size={14} /> : <MailOpen size={14} />}
                    {m.read ? 'Mark unread' : 'Mark read'}
                  </button>
                  <button
                    onClick={() => handleDelete(m._id)}
                    className="rounded-full p-2 text-red-500 transition hover:bg-red-50"
                    aria-label="Delete message"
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
