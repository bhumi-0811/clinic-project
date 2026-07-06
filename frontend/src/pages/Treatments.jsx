import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading.jsx'
import TreatmentCard from '../components/TreatmentCard.jsx'
import { treatmentCategories } from '../utils/clinicData.js'

export default function Treatments() {
  const { t } = useTranslation()
  return (
    <div>
      <section className="bg-teal-fade py-16 text-center">
        <h1 className="font-display text-4xl font-semibold text-white">{t('treatmentsPage.pageTitle')}</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/85">{t('treatmentsPage.pageSubtitle')}</p>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {treatmentCategories.map((cat) => (
          <div key={cat.id} className="mb-16 last:mb-0">
            <SectionHeading title={t(`treatmentCategories.${cat.id}`)} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.treatments.map((tr) => <TreatmentCard key={tr.slug} slug={tr.slug} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
