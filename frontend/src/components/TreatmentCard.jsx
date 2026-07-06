import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'

export default function TreatmentCard({ slug }) {
  const { t } = useTranslation()
  return (
    <Link
      to={`/treatments/${slug}`}
      className="group flex items-center justify-between rounded-2xl border border-teal-100 bg-white px-5 py-4 shadow-card transition-all hover:-translate-y-1 hover:border-teal-300 hover:shadow-soft"
    >
      <span className="font-medium text-ink/85 group-hover:text-teal-700">{t(`treatmentNames.${slug}`)}</span>
      <ArrowUpRight size={18} className="text-teal-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-600" />
    </Link>
  )
}
