import nodemailer from 'nodemailer'

interface EmailOptions {
  subject: string
  html: string
}

/**
 * Send email to gym owner
 * Uses environment variables:
 * - EMAIL_USER: Gmail address
 * - EMAIL_PASS: Gmail app password
 * - EMAIL_TO: Owner's email address
 */
export async function sendOwnerEmail(options: EmailOptions) {
  // Check if email is configured
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_TO) {
    console.warn('Email not configured. Skipping email send.')
    return
  }

  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: options.subject,
      html: options.html
    })

    console.log(`Email sent: ${options.subject}`)
  } catch (error) {
    console.error('Email send error:', error)
    // Don't throw - email failure shouldn't break auth
  }
}
