import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Loader2, CheckCircle2, XCircle } from 'lucide-react'
import api from '../utils/api.js'
import { clinic } from '../utils/clinicData.js'
import { loadRazorpayScript, CONSULT_FEES } from '../utils/razorpay.js'

export default function TeleConsultForm() {
  const { t } = useTranslation()
  const { register, handleSubmit, reset, formState: { errors }, watch } = useForm()
  // idle | loading | paying | success | payment-pending | error
  const [status, setStatus] = useState('idle')
  const consultType = watch('consultType') || 'Skin'
  const fee = `₹${CONSULT_FEES[consultType] || CONSULT_FEES.Skin}`

  const onSubmit = async (data) => {
    setStatus('loading')
    try {
      const formData = new FormData()
      Object.entries(data).forEach(([key, value]) => {
        if (key === 'reports' && value?.[0]) formData.append('reports', value[0])
        else formData.append(key, value)
      })
      formData.append('type', 'tele-consultation')

      const { data: booked } = await api.post('/appointments', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      const appointmentId = booked.appointment._id

      await payForAppointment(appointmentId)
    } catch (err) {
      setStatus('error')
    }
  }

  const payForAppointment = async (appointmentId) => {
    setStatus('paying')
    try {
      const scriptLoaded = await loadRazorpayScript()
      if (!scriptLoaded) {
        setStatus('payment-pending')
        return
      }

      const { data: order } = await api.post('/payment/create-order', { appointmentId })

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Vijaya Clinics',
        description: 'Video Consultation Fee',
        order_id: order.orderId,
        prefill: {
          name: order.name,
          email: order.email,
          contact: order.phone,
        },
        theme: { color: '#0d9488' },
        handler: async function (response) {
          try {
            await api.post('/payment/verify', {
              appointmentId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })
            setStatus('success')
            reset()
          } catch (err) {
            setStatus('payment-pending')
          }
        },
        modal: {
          ondismiss: function () {
            // User closed the checkout without paying — appointment is still
            // booked, just mark payment as pending so admin can follow up.
            setStatus('payment-pending')
          },
        },
      })

      rzp.on('payment.failed', function () {
        setStatus('payment-pending')
      })

      rzp.open()
    } catch (err) {
      setStatus('payment-pending')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-mint-50 p-10 text-center">
        <CheckCircle2 className="text-teal-600" size={40} />
        <p className="font-display text-lg font-semibold text-teal-800">{t('teleConsultForm.successTitle')}</p>
        <p className="text-sm text-ink/70">{t('teleConsultForm.successDesc')}</p>
        <button onClick={() => setStatus('idle')} className="mt-2 text-sm font-medium text-teal-600 underline">{t('teleConsultForm.bookAnother')}</button>
      </div>
    )
  }

  if (status === 'payment-pending') {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-amber-50 p-10 text-center">
        <XCircle className="text-amber-600" size={40} />
        <p className="font-display text-lg font-semibold text-amber-800">{t('teleConsultForm.pendingTitle')}</p>
        <p className="text-sm text-ink/70">{t('teleConsultForm.pendingDesc', { phone: clinic.phone })}</p>
        <button onClick={() => setStatus('idle')} className="mt-2 text-sm font-medium text-teal-600 underline">{t('teleConsultForm.bookAnother')}</button>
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
      <div className="sm:col-span-2">
        <Field label={t('formFields.email')} error={errors.email}>
          <input type="email" {...register('email', { required: t('formFields.emailRequired') })} className="input" placeholder={t('formFields.emailPlaceholder')} />
        </Field>
      </div>
      <Field label={t('teleConsultForm.consultType')} error={errors.consultType}>
        <select {...register('consultType', { required: true })} className="input">
          <option value="Skin">{t('teleConsultForm.consultTypeSkin')}</option>
          <option value="Mental Wellness">{t('teleConsultForm.consultTypeMental')}</option>
        </select>
      </Field>
      <Field label={t('teleConsultForm.preferredTime')} error={errors.preferredTime}>
        <input type="datetime-local" {...register('preferredTime', { required: t('teleConsultForm.preferredTimeRequired') })} className="input" />
      </Field>
      <div className="sm:col-span-2">
        <Field label={t('formFields.problem')} error={errors.problem}>
          <textarea {...register('problem', { required: t('formFields.problemRequired') })} rows={3} className="input" placeholder={t('teleConsultForm.problemPlaceholder')} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-sm font-medium text-ink/80">{t('formFields.uploadReports')}</label>
        <input type="file" {...register('reports')} className="w-full rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm" />
      </div>

      <div className="sm:col-span-2">
        <p className="mb-2 text-center text-sm text-ink/60">
          {t('teleConsultForm.feeNote', { fee })}
        </p>
        <button
          type="submit"
          disabled={status === 'loading' || status === 'paying'}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-fade px-6 py-3.5 font-semibold text-white shadow-soft transition hover:scale-[1.01] disabled:opacity-70"
        >
          {(status === 'loading' || status === 'paying') && <Loader2 className="animate-spin" size={18} />}
          {status === 'paying' ? t('teleConsultForm.openingPayment') : status === 'loading' ? t('teleConsultForm.booking') : t('teleConsultForm.bookAndPay', { fee })}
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
