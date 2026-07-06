import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'

import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import DoctorProfile from './pages/DoctorProfile.jsx'
import Treatments from './pages/Treatments.jsx'
import TreatmentDetail from './pages/TreatmentDetail.jsx'
import Reviews from './pages/Reviews.jsx'
import FAQ from './pages/FAQ.jsx'
import Contact from './pages/Contact.jsx'
import Appointment from './pages/Appointment.jsx'
import NotFound from './pages/NotFound.jsx'

import AdminLogin from './pages/admin/AdminLogin.jsx'
import AdminLayout from './pages/admin/AdminLayout.jsx'
import Dashboard from './pages/admin/Dashboard.jsx'
import ManageAppointments from './pages/admin/ManageAppointments.jsx'
import ManageDoctors from './pages/admin/ManageDoctors.jsx'
import ManageReviews from './pages/admin/ManageReviews.jsx'
import ManageFAQs from './pages/admin/ManageFAQs.jsx'
import ManageMessages from './pages/admin/ManageMessages.jsx'
import ProtectedRoute from './components/admin/ProtectedRoute.jsx'

import DoctorLogin from './pages/doctor/DoctorLogin.jsx'
import DoctorLayout from './pages/doctor/DoctorLayout.jsx'
import DoctorDashboard from './pages/doctor/DoctorDashboard.jsx'
import DoctorAppointments from './pages/doctor/DoctorAppointments.jsx'
import ProtectedDoctorRoute from './components/doctor/ProtectedDoctorRoute.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function PublicSite() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-doctor" element={<DoctorProfile />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/treatments/:slug" element={<TreatmentDetail />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/')
  const isDoctorRoute = pathname === '/doctor' || pathname.startsWith('/doctor/')

  return (
    <>
      <ScrollToTop />
      {isAdminRoute ? (
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="appointments" element={<ManageAppointments />} />
            <Route path="doctors" element={<ManageDoctors />} />
            <Route path="reviews" element={<ManageReviews />} />
            <Route path="faqs" element={<ManageFAQs />} />
            <Route path="messages" element={<ManageMessages />} />
          </Route>
        </Routes>
      ) : isDoctorRoute ? (
        <Routes>
          <Route path="/doctor/login" element={<DoctorLogin />} />
          <Route
            path="/doctor"
            element={
              <ProtectedDoctorRoute>
                <DoctorLayout />
              </ProtectedDoctorRoute>
            }
          >
            <Route index element={<DoctorDashboard />} />
            <Route path="appointments" element={<DoctorAppointments />} />
          </Route>
        </Routes>
      ) : (
        <PublicSite />
      )}
    </>
  )
}
