import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Building2, Video } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import InClinicForm from '../components/InClinicForm.jsx'
import TeleConsultForm from '../components/TeleConsultForm.jsx'

export default function Appointment() {
  const { t } = useTranslation()
  const [tab, setTab] = useState('in-clinic')

  return (
    <div>
      <section className="bg-teal-fade py-16 text-center">
        <h1 className="font-display text-4xl font-semibold text-white">{t('appointmentPage.pageTitle')}</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/85">{t('appointmentPage.pageSubtitle')}</p>
      </section>

      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
        <SectionHeading eyebrow={t('appointmentPage.sectionEyebrow')} title={t('appointmentPage.sectionTitle')} />

        <div className="mx-auto mt-8 flex max-w-sm rounded-full bg-teal-50 p-1.5">
          <button
            onClick={() => setTab('in-clinic')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition ${
              tab === 'in-clinic' ? 'bg-teal-fade text-white shadow-soft' : 'text-teal-700'
            }`}
          >
            <Building2 size={16} /> {t('appointmentPage.inClinicTab')}
          </button>
          <button
            onClick={() => setTab('tele')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition ${
              tab === 'tele' ? 'bg-teal-fade text-white shadow-soft' : 'text-teal-700'
            }`}
          >
            <Video size={16} /> {t('appointmentPage.teleTab')}
          </button>
        </div>

        <div className="mt-10 rounded-3xl border border-teal-100 bg-white p-6 shadow-card sm:p-10">
          {tab === 'in-clinic' ? <InClinicForm /> : <TeleConsultForm />}
        </div>
      </div>
    </div>
  )
}
