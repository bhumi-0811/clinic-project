import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, Calendar } from 'lucide-react'
import logo from '../assets/logo.jpg'
import LanguageSwitcher from './LanguageSwitcher.jsx'

export default function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/about-doctor', label: t('nav.doctor') },
    { to: '/treatments', label: t('nav.treatments') },
    { to: '/contact', label: t('nav.contact') },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-card' : 'bg-white/90'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt="Vijaya Clinics logo" className="h-11 w-11 rounded-full object-cover shadow-soft" />
          <div className="leading-tight">
            <p className="font-display text-lg font-semibold text-teal-700">Vijaya Clinics</p>
            <p className="text-[11px] tracking-wide text-teal-500">Centre for Skin &amp; Mental Health</p>
          </div>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-teal-600 ${isActive ? 'text-teal-700' : 'text-ink/70'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <LanguageSwitcher />
          <Link
            to="/appointment"
            className="flex items-center gap-2 rounded-full bg-teal-fade px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-105"
          >
            <Calendar size={16} /> {t('nav.bookAppointment')}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            className="rounded-lg p-2 text-teal-700"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobileNav" className="glass border-t border-teal-100 px-5 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-teal-50 text-teal-700' : 'text-ink/70'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/appointment"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-teal-fade px-5 py-3 text-sm font-semibold text-white"
            >
              <Calendar size={16} /> {t('nav.bookAppointment')}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
