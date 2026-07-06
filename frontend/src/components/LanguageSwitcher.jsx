import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Languages, Check } from 'lucide-react'

const LANGS = [
  { code: 'en', labelKey: 'language.en' },
  { code: 'hi', labelKey: 'language.hi' },
  { code: 'mr', labelKey: 'language.mr' },
]

export default function LanguageSwitcher({ variant = 'desktop' }) {
  const { i18n, t } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const changeLanguage = (code) => {
    i18n.changeLanguage(code)
    setOpen(false)
  }

  const current = LANGS.find((l) => l.code === i18n.language) || LANGS[0]

  if (variant === 'mobile') {
    return (
      <div className="flex items-center gap-2 rounded-lg px-3 py-2.5">
        <Languages size={16} className="text-teal-600" />
        <div className="flex gap-1.5">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => changeLanguage(l.code)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                i18n.language === l.code ? 'bg-teal-fade text-white' : 'bg-teal-50 text-teal-700'
              }`}
            >
              {t(l.labelKey)}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={t('language.label')}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border border-teal-200 px-3 py-1.5 text-xs font-medium text-teal-700 transition hover:bg-teal-50"
      >
        <Languages size={14} /> {t(current.labelKey)}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-32 overflow-hidden rounded-xl border border-teal-100 bg-white py-1 shadow-card">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => changeLanguage(l.code)}
              className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-ink/80 hover:bg-teal-50"
            >
              {t(l.labelKey)}
              {i18n.language === l.code && <Check size={14} className="text-teal-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
