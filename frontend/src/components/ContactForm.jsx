import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Loader2, CheckCircle2, Send } from 'lucide-react'
import api from '../utils/api.js'

export default function ContactForm() {
  const { t } = useTranslation()
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [status, setStatus] = useState('idle')

  const onSubmit = async (data) => {
    setStatus('loading')
    try {
      await api.post('/contact', data)
      setStatus('success')
      reset()
    } catch (err) {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-teal-50 p-8 text-center">
        <CheckCircle2 className="text-teal-600" size={36} />
        <p className="font-display text-lg font-semibold text-teal-800">{t('contactForm.sentTitle')}</p>
        <p className="text-sm text-ink/70">{t('contactForm.sentDesc')}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <div>
        <input {...register('name', { required: true })} placeholder={t('contactForm.namePlaceholder')} className="input" />
        {errors.name && <p className="mt-1 text-xs text-red-500">{t('contactForm.nameRequired')}</p>}
      </div>
      <div>
        <input type="email" {...register('email', { required: true })} placeholder={t('contactForm.emailPlaceholder')} className="input" />
        {errors.email && <p className="mt-1 text-xs text-red-500">{t('contactForm.emailRequired')}</p>}
      </div>
      <div>
        <input {...register('phone', { required: true, pattern: /^[0-9]{10}$/ })} placeholder={t('contactForm.phonePlaceholder')} className="input" />
        {errors.phone && <p className="mt-1 text-xs text-red-500">{t('contactForm.phoneInvalid')}</p>}
      </div>
      <div>
        <textarea {...register('message', { required: true })} rows={4} placeholder={t('contactForm.messagePlaceholder')} className="input" />
        {errors.message && <p className="mt-1 text-xs text-red-500">{t('contactForm.messageRequired')}</p>}
      </div>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="flex items-center justify-center gap-2 rounded-full bg-teal-fade px-6 py-3.5 font-semibold text-white shadow-soft transition hover:scale-[1.01] disabled:opacity-70"
      >
        {status === 'loading' ? <Loader2 className="animate-spin" size={18} /> : <Send size={16} />}
        {t('contactForm.send')}
      </button>
      {status === 'error' && <p className="text-center text-sm text-red-500">{t('contactForm.errorMsg')}</p>}
    </form>
  )
}
