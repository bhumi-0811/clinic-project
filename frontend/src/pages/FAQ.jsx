import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading.jsx'
import FAQList from '../components/FAQList.jsx'

export default function FAQ() {
  const { t } = useTranslation()
  return (
    <div>
      <section className="bg-teal-fade py-16 text-center">
        <h1 className="font-display text-4xl font-semibold text-white">{t('faqPage.pageTitle')}</h1>
      </section>
      <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <SectionHeading eyebrow={t('faqPage.sectionEyebrow')} title={t('faqPage.sectionTitle')} subtitle={t('faqPage.sectionSubtitle')} />
        <div className="mt-10">
          <FAQList />
        </div>
      </div>
    </div>
  )
}
