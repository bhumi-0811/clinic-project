import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Calendar, Phone, Sparkles, ShieldCheck, HeartHandshake, Users, Brain, Stethoscope } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import AnimatedCounter from '../components/AnimatedCounter.jsx'
import TreatmentCard from '../components/TreatmentCard.jsx'
import { clinic, doctor, stats, allTreatments } from '../utils/clinicData.js'
import doctorImg from '../assets/doctor-video.jpg'
import entranceImg from '../assets/entrance-door.jpg'

export default function Home() {
  const { t } = useTranslation()

  const highlights = [
    { icon: Sparkles, title: t('home.highlight1Title'), desc: t('home.highlight1Desc') },
    { icon: HeartHandshake, title: t('home.highlight2Title'), desc: t('home.highlight2Desc') },
    { icon: Stethoscope, title: t('home.highlight3Title'), desc: t('home.highlight3Desc') },
    { icon: ShieldCheck, title: t('home.highlight4Title'), desc: t('home.highlight4Desc') },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-teal-fade">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-mint-300/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium text-white/90">
              <Brain size={14} /> {t('home.heroEyebrow')}
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              {t('home.heroTitleLine1')} <br /> {t('home.heroTitleLine2')} <br /> {t('home.heroTitleLine3')}
            </h1>
            <p className="mt-5 max-w-md text-white/85">
              {t('home.heroDesc')}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/appointment" className="flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-teal-700 shadow-soft transition hover:scale-105">
                <Calendar size={18} /> {t('nav.bookAppointment')}
              </Link>
              <a href={`tel:${clinic.phone}`} className="flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">
                <Phone size={18} /> {t('home.callNow')}
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative mx-auto max-w-sm"
          >
            <div className="glass rounded-3xl p-2 shadow-soft">
              <img src={doctorImg} alt="Dr. Amit Nikam at Vijaya Clinics" className="aspect-[3/4] w-full rounded-2xl object-cover" />
            </div>
            <div className="glass-dark absolute -bottom-6 -left-6 rounded-2xl px-5 py-4 text-white shadow-soft">
              <p className="font-display text-sm font-semibold">{doctor.name}</p>
              <p className="text-xs text-white/80">{t('doctorData.designation')}</p>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="border-t border-white/15 bg-black/10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 sm:grid-cols-4 lg:px-8">
            {stats.map((s) => <AnimatedCounter key={s.key} value={s.value} suffix={s.suffix} label={t(`stats.${s.key}`)} />)}
          </div>
        </div>
      </section>

      {/* Consultation cards */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading eyebrow={t('home.consultEyebrow')} title={t('home.consultTitle')} subtitle={t('home.consultSubtitle')} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-teal-100 bg-white p-8 shadow-card">
            <div className="mb-5 inline-flex rounded-2xl bg-teal-50 p-3 text-teal-600"><Stethoscope size={26} /></div>
            <h3 className="font-display text-xl font-semibold text-teal-800">{t('home.skinTitle')}</h3>
            <p className="mt-2 text-sm text-ink/70">{t('home.skinDesc')}</p>
            <ul className="mt-4 space-y-1 text-sm text-ink/60">
              <li>• {t('home.skinFeature1')}</li><li>• {t('home.skinFeature2')}</li><li>• {t('home.skinFeature3')}</li>
            </ul>
            <Link to="/appointment" className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-fade px-5 py-2.5 text-sm font-semibold text-white">
              {t('home.bookSkinConsult')}
            </Link>
          </div>
          <div className="rounded-3xl border border-mint-200 bg-mint-50 p-8 shadow-card">
            <div className="mb-5 inline-flex rounded-2xl bg-white p-3 text-mint-600"><Brain size={26} /></div>
            <h3 className="font-display text-xl font-semibold text-teal-800">{t('home.mentalTitle')}</h3>
            <p className="mt-2 text-sm text-ink/70">{t('home.mentalDesc')}</p>
            <ul className="mt-4 space-y-1 text-sm text-ink/60">
              <li>• {t('home.mentalFeature1')}</li><li>• {t('home.mentalFeature2')}</li><li>• {t('home.mentalFeature3')}</li>
            </ul>
            <Link to="/appointment" className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white">
              {t('home.bookMentalConsult')}
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-sand-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading eyebrow={t('home.whyEyebrow')} title={t('home.whyTitle')} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-2xl bg-white p-6 text-center shadow-card">
                <div className="mx-auto inline-flex rounded-2xl bg-teal-50 p-3 text-teal-600"><h.icon size={22} /></div>
                <p className="mt-4 font-display font-semibold text-teal-800">{h.title}</p>
                <p className="mt-2 text-sm text-ink/65">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments preview */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading eyebrow={t('home.treatmentsEyebrow')} title={t('home.treatmentsTitle')} subtitle={t('home.treatmentsSubtitle')} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allTreatments.slice(0, 9).map((tr) => <TreatmentCard key={tr.slug} slug={tr.slug} />)}
        </div>
        <div className="mt-8 text-center">
          <Link to="/treatments" className="text-sm font-semibold text-teal-600 underline">{t('home.viewAllTreatments')}</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-teal-800 py-16 text-center">
        <img src={entranceImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto max-w-2xl px-6">
          <Users className="mx-auto text-mint-300" size={32} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">{t('home.ctaTitle')}</h2>
          <Link to="/appointment" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-teal-700 shadow-soft transition hover:scale-105">
            <Calendar size={18} /> {t('home.ctaButton')}
          </Link>
        </div>
      </section>
    </div>
  )
}
