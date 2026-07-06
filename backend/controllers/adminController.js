import Appointment from '../models/Appointment.js'
import Review from '../models/Review.js'
import ContactMessage from '../models/ContactMessage.js'
import FAQ from '../models/FAQ.js'

export async function getDashboardStats(req, res, next) {
  try {
    const [
      totalAppointments,
      pendingAppointments,
      confirmedAppointments,
      completedAppointments,
      cancelledAppointments,
      inClinicCount,
      teleConsultCount,
      totalReviews,
      pendingReviews,
      unreadMessages,
      totalMessages,
      totalFaqs,
      recentAppointments,
    ] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.countDocuments({ status: 'pending' }),
      Appointment.countDocuments({ status: 'confirmed' }),
      Appointment.countDocuments({ status: 'completed' }),
      Appointment.countDocuments({ status: 'cancelled' }),
      Appointment.countDocuments({ type: 'in-clinic' }),
      Appointment.countDocuments({ type: 'tele-consultation' }),
      Review.countDocuments(),
      Review.countDocuments({ approved: false }),
      ContactMessage.countDocuments({ read: false }),
      ContactMessage.countDocuments(),
      FAQ.countDocuments(),
      Appointment.find().sort({ createdAt: -1 }).limit(5),
    ])

    res.json({
      appointments: {
        total: totalAppointments,
        pending: pendingAppointments,
        confirmed: confirmedAppointments,
        completed: completedAppointments,
        cancelled: cancelledAppointments,
        inClinic: inClinicCount,
        teleConsultation: teleConsultCount,
      },
      reviews: { total: totalReviews, pending: pendingReviews },
      messages: { total: totalMessages, unread: unreadMessages },
      faqs: { total: totalFaqs },
      recentAppointments,
    })
  } catch (err) {
    next(err)
  }
}
