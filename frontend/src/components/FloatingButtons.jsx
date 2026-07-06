import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MessageCircle, Phone, Calendar, ArrowUp } from 'lucide-react'
import { clinic } from '../utils/clinicData.js'

export default function FloatingButtons() {
  const { t } = useTranslation()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t('floatingButtons.scrollTop')}
          className="rounded-full bg-white p-3 text-teal-700 shadow-card transition hover:scale-110"
        >
          <ArrowUp size={18} />
        </button>
      )}
      <a
        href={`https://wa.me/91${clinic.phone}`}
        target="_blank"
        rel="noreferrer"
        aria-label={t('floatingButtons.whatsapp')}
        className="rounded-full bg-[#25D366] p-3.5 text-white shadow-card transition hover:scale-110"
      >
        <MessageCircle size={20} />
      </a>
      <a
        href={`tel:${clinic.phone}`}
        aria-label={t('floatingButtons.call')}
        className="rounded-full bg-teal-600 p-3.5 text-white shadow-card transition hover:scale-110"
      >
        <Phone size={20} />
      </a>
      <Link
        to="/appointment"
        aria-label={t('floatingButtons.bookAria')}
        className="flex items-center gap-2 rounded-full bg-teal-fade px-4 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:scale-105"
      >
        <Calendar size={18} />
        <span className="hidden sm:inline">{t('floatingButtons.book')}</span>
      </Link>
    </div>
  )
}
