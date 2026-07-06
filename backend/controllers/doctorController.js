import Appointment from '../models/Appointment.js'

// Doctors only see appointments booked under their name (the `doctor` field on Appointment).
// This keeps things simple for a single-doctor clinic and scales naturally once more
// doctors are added via the admin dashboard.
export async function getMyAppointments(req, res, next) {
  try {
    const { status, type } = req.query
    const filter = { doctor: req.doctor.name }
    if (status) filter.status = status
    if (type) filter.type = type
    const appointments = await Appointment.find(filter).sort({ createdAt: -1 })
    res.json(appointments)
  } catch (err) {
    next(err)
  }
}

export async function getMyStats(req, res, next) {
  try {
    const doctorFilter = { doctor: req.doctor.name }
    const todayStart = new Date()
    todayStart.setHours(0, 0, 0, 0)
    const todayEnd = new Date()
    todayEnd.setHours(23, 59, 59, 999)

    const [total, pending, confirmed, completed, todayAppointments] = await Promise.all([
      Appointment.countDocuments(doctorFilter),
      Appointment.countDocuments({ ...doctorFilter, status: 'pending' }),
      Appointment.countDocuments({ ...doctorFilter, status: 'confirmed' }),
      Appointment.countDocuments({ ...doctorFilter, status: 'completed' }),
      Appointment.find({
        ...doctorFilter,
        createdAt: { $gte: todayStart, $lte: todayEnd },
      }).sort({ createdAt: -1 }),
    ])

    res.json({ total, pending, confirmed, completed, todayAppointments })
  } catch (err) {
    next(err)
  }
}

export async function updateConsultation(req, res, next) {
  try {
    const appointment = await Appointment.findOne({ _id: req.params.id, doctor: req.doctor.name })
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found or not assigned to you' })
    }

    const { status, diagnosis, prescription, doctorNotes } = req.body

    if (status) appointment.status = status
    if (diagnosis !== undefined) appointment.diagnosis = diagnosis
    if (prescription !== undefined) appointment.prescription = prescription
    if (doctorNotes !== undefined) appointment.doctorNotes = doctorNotes
    if (status === 'completed' && !appointment.consultedAt) {
      appointment.consultedAt = new Date()
    }

    await appointment.save()
    res.json(appointment)
  } catch (err) {
    next(err)
  }
}
