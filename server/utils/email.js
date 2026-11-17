import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export async function sendEnquiryEmail(enquiry) {
  const { name, phone, email, date, guests, message, receivedAt } = enquiry

  const mailOptions = {
    from: `"Golden Tree Website" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
    subject: `New Enquiry from Golden Tree Website - ${name}`,
    text: `
New enquiry received from the Golden Tree Restaurant & Hotel website.

Name: ${name}
Phone/WhatsApp: ${phone}
Email: ${email || 'Not provided'}
Date: ${date || 'Not specified'}
Guests: ${guests || 'Not specified'}
Message: ${message || 'No message'}
Received at: ${receivedAt}

Please reply via WhatsApp or phone.
    `,
    html: `
<div style="font-family: Poppins, sans-serif; background:#0A0A0A; color:#F7F4EF; padding:24px; border-radius:12px; border:1px solid #C5A05933;">
  <h2 style="color:#C5A059; font-family:'Playfair Display', serif; margin-bottom:16px;">New Website Enquiry</h2>
  <p style="margin:0 0 8px 0;"><strong style="color:#C5A059;">Name:</strong> ${name}</p>
  <p style="margin:0 0 8px 0;"><strong style="color:#C5A059;">Phone/WhatsApp:</strong> <a href="https://wa.me/${phone.replace(/\D/g,'')}" style="color:#C5A059;">${phone}</a></p>
  <p style="margin:0 0 8px 0;"><strong style="color:#C5A059;">Email:</strong> ${email || 'Not provided'}</p>
  <p style="margin:0 0 8px 0;"><strong style="color:#C5A059;">Date:</strong> ${date || 'Not specified'}</p>
  <p style="margin:0 0 8px 0;"><strong style="color:#C5A059;">Guests:</strong> ${guests || 'Not specified'}</p>
  <p style="margin:0 0 8px 0;"><strong style="color:#C5A059;">Message:</strong> ${message || 'No message'}</p>
  <p style="margin:0 0 8px 0;"><strong style="color:#C5A059;">Received at:</strong> ${receivedAt}</p>
</div>
    `,
  }

  return transporter.sendMail(mailOptions)
}
