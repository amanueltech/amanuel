import { Resend } from 'resend'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { name, email, message } = req.body || {}

  if (![name, email, message].every(
    value => typeof value === 'string' && value.trim()
  )) {
    return res.status(400).json({
      message: 'Please provide your name, email, and message.'
    })
  }

  if (name.length > 80 || email.length > 160 || message.length > 3000) {
    return res.status(400).json({ message: 'One or more fields are too long.' })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' })
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)

    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM,
      to: process.env.CONTACT_TO,
      replyTo: email,
      subject: `Portfolio message from ${name.trim()}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    })

    if (error) throw error

    return res.status(200).json({
      message: 'Message sent successfully. Thanks for reaching out!'
    })
  } catch (error) {
    console.error('Contact email failed:', error)
    return res.status(500).json({
      message: 'Email could not be sent right now. Please try again later.'
    })
  }
}