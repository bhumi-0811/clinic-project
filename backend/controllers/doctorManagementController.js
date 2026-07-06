import Doctor from '../models/Doctor.js'

export async function createDoctorAccount(req, res, next) {
  try {
    const { name, username, password, designation, specializations, phone, email } = req.body

    if (!name || !username || !password) {
      return res.status(400).json({ message: 'Name, username and password are required' })
    }

    const existing = await Doctor.findOne({ username: username.toLowerCase().trim() })
    if (existing) {
      return res.status(409).json({ message: 'A doctor with this username already exists' })
    }

    const doctor = await Doctor.create({
      name,
      username: username.toLowerCase().trim(),
      password,
      designation,
      specializations,
      phone,
      email,
    })

    res.status(201).json({
      id: doctor._id,
      name: doctor.name,
      username: doctor.username,
      designation: doctor.designation,
      specializations: doctor.specializations,
      phone: doctor.phone,
      email: doctor.email,
      active: doctor.active,
    })
  } catch (err) {
    next(err)
  }
}

export async function getDoctorAccounts(req, res, next) {
  try {
    const doctors = await Doctor.find().select('-password').sort({ createdAt: -1 })
    res.json(doctors)
  } catch (err) {
    next(err)
  }
}

export async function updateDoctorAccount(req, res, next) {
  try {
    const { name, designation, specializations, phone, email, active, password } = req.body
    const doctor = await Doctor.findById(req.params.id)
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' })

    if (name !== undefined) doctor.name = name
    if (designation !== undefined) doctor.designation = designation
    if (specializations !== undefined) doctor.specializations = specializations
    if (phone !== undefined) doctor.phone = phone
    if (email !== undefined) doctor.email = email
    if (active !== undefined) doctor.active = active
    if (password) doctor.password = password // re-hashed by pre-save hook

    await doctor.save()
    const { password: _pw, ...safeDoctor } = doctor.toObject()
    res.json(safeDoctor)
  } catch (err) {
    next(err)
  }
}

export async function deleteDoctorAccount(req, res, next) {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id)
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' })
    res.json({ message: 'Doctor account deleted' })
  } catch (err) {
    next(err)
  }
}

// Public — used by the booking form to populate the "Preferred Doctor" dropdown
export async function getActiveDoctorsPublic(req, res, next) {
  try {
    const doctors = await Doctor.find({ active: true }).select('name designation specializations')
    res.json(doctors)
  } catch (err) {
    next(err)
  }
}
