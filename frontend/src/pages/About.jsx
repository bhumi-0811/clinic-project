import { useTranslation } from 'react-i18next'
import { ShieldCheck, Eye, Target } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import interiorImg from '../assets/interior-1.jpg'

export default function About() {
  const { t } = useTranslation()
  return (
    <div>
      <section className="bg-teal-fade py-16 text-center">
        <h1 className="font-display text-4xl font-semibold text-white">{t('about.pageTitle')}</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/85">{t('about.pageSubtitle')}</p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">
        <img src={interiorImg} alt="Vijaya Clinics interior" className="w-full rounded-3xl object-cover shadow-soft" />
        <div>
          <SectionHeading eyebrow={t('about.storyEyebrow')} title={t('about.storyTitle')} />
          <p className="mt-6 text-ink/75">
            {t('about.storyPara1')}
          </p>
          <p className="mt-4 text-ink/75">
            {t('about.storyPara2')}
          </p>
        </div>
      </section>

      <section className="bg-sand-50 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:grid-cols-3 lg:px-8">
          <div className="rounded-2xl bg-white p-8 text-center shadow-card">
            <Target className="mx-auto text-teal-600" size={28} />
            <p className="mt-4 font-display font-semibold text-teal-800">{t('about.missionTitle')}</p>
            <p className="mt-2 text-sm text-ink/65">{t('about.missionDesc')}</p>
          </div>
          <div className="rounded-2xl bg-white p-8 text-center shadow-card">
            <Eye className="mx-auto text-teal-600" size={28} />
            <p className="mt-4 font-display font-semibold text-teal-800">{t('about.visionTitle')}</p>
            <p className="mt-2 text-sm text-ink/65">{t('about.visionDesc')}</p>
          </div>
          <div className="rounded-2xl bg-white p-8 text-center shadow-card">
            <ShieldCheck className="mx-auto text-teal-600" size={28} />
            <p className="mt-4 font-display font-semibold text-teal-800">{t('about.promiseTitle')}</p>
            <p className="mt-2 text-sm text-ink/65">{t('about.promiseDesc')}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
