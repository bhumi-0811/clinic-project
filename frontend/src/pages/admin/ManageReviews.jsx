import { useEffect, useState } from 'react'
import { Loader2, Star, Check, X, Trash2 } from 'lucide-react'
import api from '../../utils/api.js'

export default function ManageReviews() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all') // all | pending | approved

  async function fetchReviews() {
    setLoading(true)
    try {
      const { data } = await api.get('/reviews/all')
      setReviews(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load reviews')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReviews()
  }, [])

  async function handleApproval(id, approved) {
    try {
      const { data } = await api.patch(`/reviews/${id}/approve`, { approved })
      setReviews((prev) => prev.map((r) => (r._id === id ? data : r)))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update review')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this review permanently?')) return
    try {
      await api.delete(`/reviews/${id}`)
      setReviews((prev) => prev.filter((r) => r._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete review')
    }
  }

  const filtered = reviews.filter((r) => {
    if (filter === 'pending') return !r.approved
    if (filter === 'approved') return r.approved
    return true
  })

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-teal-800">Reviews</h1>
      <p className="mt-1 text-sm text-ink/60">Approve reviews before they appear on the public site.</p>

      <div className="mt-5 flex gap-2">
        {['all', 'pending', 'approved'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
              filter === f ? 'bg-teal-fade text-white' : 'bg-white text-ink/60 shadow-card hover:text-teal-600'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="animate-spin text-teal-600" size={32} />
        </div>
      ) : error ? (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      ) : filtered.length === 0 ? (
        <p className="mt-8 text-center text-sm text-ink/50">No reviews found.</p>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((r) => (
            <div key={r._id} className="rounded-2xl bg-white p-5 shadow-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-ink">{r.name}</p>
                  <div className="mt-1 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < r.rating ? 'fill-gold text-gold' : 'text-sand-100'}
                      />
                    ))}
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    r.approved ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                  }`}
                >
                  {r.approved ? 'Approved' : 'Pending'}
                </span>
              </div>
              <p className="mt-3 text-sm text-ink/70">{r.comment}</p>
              <div className="mt-4 flex items-center gap-2">
                {!r.approved ? (
                  <button
                    onClick={() => handleApproval(r._id, true)}
                    className="flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-700 hover:bg-teal-100"
                  >
                    <Check size={14} /> Approve
                  </button>
                ) : (
                  <button
                    onClick={() => handleApproval(r._id, false)}
                    className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-100"
                  >
                    <X size={14} /> Unpublish
                  </button>
                )}
                <button
                  onClick={() => handleDelete(r._id)}
                  className="flex items-center gap-1 rounded-full bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
