import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Calendar, Clock, CheckCircle2 } from 'lucide-react'
import { allTreatments } from '../utils/clinicData.js'
import NotFound from './NotFound.jsx'

export default function TreatmentDetail() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const treatment = allTreatments.find((tr) => tr.slug === slug)

  if (!treatment) return <NotFound />

  const name = t(`treatmentNames.${treatment.slug}`)
  const categoryLabel = t(`treatmentCategories.${treatment.categoryId}`)

  return (
    <div>
      <section className="bg-teal-fade py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint-200">{categoryLabel}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-white">{name}</h1>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-teal-800">{t('treatmentDetail.overview')}</h2>
            <p className="mt-2 text-sm text-ink/70">
              {t('treatmentDetail.overviewText', { name })}
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-teal-800">{t('treatmentDetail.benefits')}</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-ink/70">
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal-500" /> {t('treatmentDetail.benefit1')}</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal-500" /> {t('treatmentDetail.benefit2')}</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal-500" /> {t('treatmentDetail.benefit3')}</li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-teal-800">{t('treatmentDetail.duration')}</h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-ink/70"><Clock size={16} className="text-teal-500" /> {t('treatmentDetail.durationText')}</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-teal-800">{t('treatmentDetail.care')}</h2>
            <p className="mt-2 text-sm text-ink/70">{t('treatmentDetail.careText')}</p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl bg-sand-50 p-8 text-center">
          <p className="font-display text-lg font-semibold text-teal-800">{t('treatmentDetail.readyToDiscuss', { name: name.toLowerCase() })}</p>
          <Link to="/appointment" className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-fade px-6 py-3 text-sm font-semibold text-white shadow-soft">
            <Calendar size={16} /> {t('treatmentDetail.bookAppointment')}
          </Link>
        </div>
      </div>
    </div>
  )
}
