import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'
import path from 'path'
import { fileURLToPath } from 'url'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000
const __dirname = path.dirname(fileURLToPath(import.meta.url))

app.use(cors())
app.use(express.json({ limit: '20kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'amanuel-portfolio-api' })
})

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {}
  if (![name, email, message].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ message: 'Please provide your name, email, and message.' })
  }
  if (name.length > 80 || email.length > 160 || message.length > 3000) {
    return res.status(400).json({ message: 'One or more fields are too long.' })
  }
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!validEmail) return res.status(400).json({ message: 'Please enter a valid email address.' })

  const smtpReady = process.env.SMTP_HOST && process.env.SMTP_USER &&
    process.env.SMTP_PASS && process.env.CONTACT_TO && process.env.CONTACT_FROM

  if (!smtpReady) {
    return res.status(503).json({
      message: 'The contact form is not connected to email yet. Please contact me through GitHub for now.'
    })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE).toLowerCase() === 'true',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    })
    await transporter.sendMail({
      from: process.env.CONTACT_FROM,
      to: process.env.CONTACT_TO,
      replyTo: email,
      subject: `Portfolio message from ${name.trim()}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    })
    return res.json({ message: 'Message sent successfully. Thanks for reaching out!' })
  } catch (error) {
    console.error('Contact email failed:', error.message)
    return res.status(500).json({ message: 'Email could not be sent right now. Please try again later.' })
  }
})

// Serve the built Vue app when running in production.
const distPath = path.resolve(__dirname, '../dist')
app.use(express.static(distPath))
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next()
  res.sendFile(path.join(distPath, 'index.html'), error => error && next())
})

app.listen(PORT, () => console.log(`Portfolio server running on http://localhost:${PORT}`))
