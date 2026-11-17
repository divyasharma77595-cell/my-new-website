import { Router } from 'express'
import { sendEnquiryEmail } from '../utils/email.js'

const router = Router()

router.post('/', async (req, res) => {
  try {
    const { name, phone, email, date, guests, message } = req.body

    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Name is required' })
    }
    if (!phone || !phone.trim()) {
      return res.status(400).json({ success: false, message: 'Phone number is required' })
    }
    const phoneRegex = /^[\d\s\+\-]{7,}$/
    if (!phoneRegex.test(phone.trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid phone number' })
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address' })
    }

    const enquiry = {
      name: name.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : '',
      date: date || '',
      guests: guests || '',
      message: message ? message.trim() : '',
      receivedAt: new Date().toISOString(),
    }

    await sendEnquiryEmail(enquiry)

    return res.status(200).json({ success: true, message: 'Enquiry sent successfully' })
  } catch (err) {
    console.error('Contact form error:', err)
    return res.status(500).json({ success: false, message: 'Failed to send enquiry. Please try again later.' })
  }
})

export default router
