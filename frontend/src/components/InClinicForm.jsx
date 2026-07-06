import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Loader2, CheckCircle2 } from 'lucide-react'
import api from '../utils/api.js'
import { clinic } from '../utils/clinicData.js'

export default function InClinicForm() {
  const { t } = useTranslation()
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [doctors, setDoctors] = useState([])

  useEffect(() => {
    api
      .get('/doctors')
      .then(({ data }) => setDoctors(data))
      .catch(() => setDoctors([]))
  }, [])

  const onSubmit = async (data) => {
    setStatus('loading')
    try {
      const formData = new FormData()
      Object.entries(data).forEach(([key, value]) => {
        if (key === 'reports' && value?.[0]) formData.append('reports', value[0])
        else formData.append(key, value)
      })
      formData.append('type', 'in-clinic')
      await api.post('/appointments', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      setStatus('success')
      reset()
    } catch (err) {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-teal-50 p-10 text-center">
        <CheckCircle2 className="text-teal-600" size={40} />
        <p className="font-display text-lg font-semibold text-teal-800">{t('inClinicForm.successTitle')}</p>
        <p className="text-sm text-ink/70">{t('inClinicForm.successDesc')}</p>
        <button onClick={() => setStatus('idle')} className="mt-2 text-sm font-medium text-teal-600 underline">{t('inClinicForm.bookAnother')}</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
      <Field label={t('formFields.fullName')} error={errors.name}>
        <input {...register('name', { required: t('formFields.nameRequired') })} className="input" placeholder={t('formFields.namePlaceholder')} />
      </Field>
      <Field label={t('formFields.age')} error={errors.age}>
        <input type="number" {...register('age', { required: t('formFields.ageRequired'), min: 1 })} className="input" placeholder={t('formFields.agePlaceholder')} />
      </Field>
      <Field label={t('formFields.gender')} error={errors.gender}>
        <select {...register('gender', { required: t('formFields.genderRequired') })} className="input">
          <option value="">{t('formFields.genderSelect')}</option>
          <option value="Male">{t('formFields.genderMale')}</option>
          <option value="Female">{t('formFields.genderFemale')}</option>
          <option value="Other">{t('formFields.genderOther')}</option>
        </select>
      </Field>
      <Field label={t('formFields.phone')} error={errors.phone}>
        <input {...register('phone', { required: t('formFields.phoneRequired'), pattern: { value: /^[0-9]{10}$/, message: t('formFields.phoneInvalid') } })} className="input" placeholder={t('formFields.phonePlaceholder')} />
      </Field>
      <Field label={t('formFields.email')} error={errors.email}>
        <input type="email" {...register('email', { required: t('formFields.emailRequired') })} className="input" placeholder={t('formFields.emailPlaceholder')} />
      </Field>
      <Field label={t('inClinicForm.preferredDoctor')} error={errors.doctor}>
        <select {...register('doctor')} className="input">
          {doctors.length > 0 ? (
            doctors.map((d) => <option key={d._id}>{d.name}</option>)
          ) : (
            <option>Dr. Amit Nikam</option>
          )}
        </select>
      </Field>
      <Field label={t('inClinicForm.preferredDate')} error={errors.date}>
        <input type="date" {...register('date', { required: t('inClinicForm.dateRequired') })} className="input" />
      </Field>
      <Field label={t('inClinicForm.preferredTime')} error={errors.time}>
        <input type="time" {...register('time', { required: t('inClinicForm.timeRequired') })} className="input" />
      </Field>
      <div className="sm:col-span-2">
        <Field label={t('formFields.problem')} error={errors.problem}>
          <textarea {...register('problem', { required: t('formFields.problemRequired') })} rows={3} className="input" placeholder={t('inClinicForm.problemPlaceholder')} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-sm font-medium text-ink/80">{t('formFields.uploadReports')}</label>
        <input type="file" {...register('reports')} className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm" />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-fade px-6 py-3.5 font-semibold text-white shadow-soft transition hover:scale-[1.01] disabled:opacity-70"
        >
          {status === 'loading' && <Loader2 className="animate-spin" size={18} />}
          {t('inClinicForm.submit')}
        </button>
        {status === 'error' && <p className="mt-2 text-center text-sm text-red-500">{t('formFields.errorFallback', { phone: clinic.phone })}</p>}
      </div>
    </form>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-ink/80">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error.message}</p>}
    </div>
  )
}
