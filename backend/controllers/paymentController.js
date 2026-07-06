import crypto from 'crypto'
import razorpay from '../config/razorpay.js'
import Appointment from '../models/Appointment.js'

// Consultation fees (in INR) by consult type. Keep this on the server so the
// amount can never be tampered with from the browser.
const CONSULT_FEES = {
  Skin: 499,
  'Mental Wellness': 699,
}

// POST /api/payment/create-order
// Body: { appointmentId }
export async function createOrder(req, res, next) {
  try {
    const { appointmentId } = req.body
    if (!appointmentId) return res.status(400).json({ message: 'appointmentId is required' })

    const appointment = await Appointment.findById(appointmentId)
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' })
    if (appointment.paymentStatus === 'paid') {
      return res.status(400).json({ message: 'This appointment is already paid for' })
    }

    const amount = CONSULT_FEES[appointment.consultType] || 499

    const order = await razorpay.orders.create({
      amount: amount * 100, // paise
      currency: 'INR',
      receipt: `appt_${appointment._id}`,
      notes: {
        appointmentId: String(appointment._id),
        patientName: appointment.name,
        consultType: appointment.consultType || '',
      },
    })

    appointment.amount = amount
    appointment.razorpayOrderId = order.id
    await appointment.save()

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      appointmentId: appointment._id,
      name: appointment.name,
      email: appointment.email,
      phone: appointment.phone,
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/payment/verify
// Body: { appointmentId, razorpay_order_id, razorpay_payment_id, razorpay_signature }
export async function verifyPayment(req, res, next) {
  try {
    const { appointmentId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body

    if (!appointmentId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: 'Missing payment verification fields' })
    }

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    const isValid = expectedSignature === razorpay_signature
    if (!isValid) {
      await Appointment.findByIdAndUpdate(appointmentId, { paymentStatus: 'failed' })
      return res.status(400).json({ verified: false, message: 'Payment verification failed' })
    }

    const appointment = await Appointment.findByIdAndUpdate(
      appointmentId,
      {
        paymentStatus: 'paid',
        razorpayPaymentId: razorpay_payment_id,
        status: 'confirmed',
      },
      { new: true }
    )
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' })

    res.json({ verified: true, message: 'Payment verified successfully', appointment })
  } catch (err) {
    next(err)
  }
}

// POST /api/payment/webhook
// Optional but recommended: Razorpay server-to-server webhook so payment status
// stays correct even if the user closes the tab right after paying.
// Configure this URL + secret in Razorpay Dashboard → Settings → Webhooks.
export async function razorpayWebhook(req, res, next) {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET
    const signature = req.headers['x-razorpay-signature']

    if (webhookSecret) {
      const expected = crypto.createHmac('sha256', webhookSecret).update(req.rawBody || JSON.stringify(req.body)).digest('hex')
      if (expected !== signature) return res.status(400).json({ message: 'Invalid webhook signature' })
    }

    const event = req.body
    if (event.event === 'payment.captured') {
      const payment = event.payload?.payment?.entity
      const appointmentId = payment?.notes?.appointmentId
      if (appointmentId) {
        await Appointment.findByIdAndUpdate(appointmentId, {
          paymentStatus: 'paid',
          razorpayPaymentId: payment.id,
          status: 'confirmed',
        })
      }
    }

    res.json({ received: true })
  } catch (err) {
    next(err)
  }
}
