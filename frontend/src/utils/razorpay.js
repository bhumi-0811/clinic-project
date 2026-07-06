// Fees shown to the user for display only — the backend re-checks these
// against Appointment.consultType before creating the actual Razorpay order,
// so this list is purely cosmetic and can never be tampered with to change
// the amount actually charged.
export const CONSULT_FEES = {
  Skin: 499,
  'Mental Wellness': 699,
}

// Loads the Razorpay Checkout script if it isn't already on the page.
// index.html already includes it via a <script> tag, but this makes the
// component resilient even if that tag is ever removed or fails to load.
export function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true)

    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]')
    if (existing) {
      existing.addEventListener('load', () => resolve(true))
      existing.addEventListener('error', () => resolve(false))
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}
