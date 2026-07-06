import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading.jsx'
import ReviewList from '../components/ReviewList.jsx'

export default function Reviews() {
  const { t } = useTranslation()
  return (
    <div>
      <section className="bg-teal-fade py-16 text-center">
        <h1 className="font-display text-4xl font-semibold text-white">{t('reviewsPage.pageTitle')}</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/85">{t('reviewsPage.pageSubtitle')}</p>
      </section>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionHeading eyebrow={t('reviewsPage.sectionEyebrow')} title={t('reviewsPage.sectionTitle')} />
        <div className="mt-12">
          <ReviewList />
        </div>
      </div>
    </div>
  )
}
