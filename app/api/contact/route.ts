import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { validateContactForm } from '@/lib/validations/contact'

export async function POST(request: NextRequest) {
  try {
    // Check environment variables
    const emailUser = process.env.EMAIL_USER
    const emailPass = process.env.EMAIL_PASS
    const emailTo = process.env.EMAIL_TO

    if (!emailUser || !emailPass || !emailTo) {
      throw new Error(
        'Missing email configuration. Please check EMAIL_USER, EMAIL_PASS, and EMAIL_TO environment variables.'
      )
    }

    // Safely parse request body
    const body = await request.json().catch(() => ({}))
    const { name = '', email = '', message = '' } = body

    // Validate the form data
    const validation = validateContactForm({ name, email, message })
    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.errors },
        { status: 400 }
      )
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,          // ← important
  auth: {
    user: emailUser,
    pass: emailPass,
  },
})

    // ── Email 1: Notify the site owner ──────────────────────────────────────
    await transporter.sendMail({
      from: emailUser,
      to: emailTo,
      subject: `New Contact Form Message from ${name}`,
      text: `
Name: ${name}
Email: ${email}
Message: ${message}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h3 style="color: #333;">New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p style="background: #f5f5f5; padding: 12px; border-radius: 6px;">
            ${message.replace(/\n/g, '<br>')}
          </p>
        </div>
      `,
    })

    // ── Email 2: Confirmation email to the user ──────────────────────────────
    await transporter.sendMail({
      from: emailUser,
      to: email,                          // sends to the user who filled the form
      subject: `We received your message, ${name}!`,
      text: `
Hi ${name},

Thanks for reaching out! We've received your message and will get back to you as soon as possible.

Here's a copy of what you sent:
---------------------------------
${message}
---------------------------------

Best regards,
The Team
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h3 style="color: #333;">Thanks for reaching out, ${name}! 👋</h3>
          <p>We've received your message and will get back to you as soon as possible.</p>

          <p><strong>Here's a copy of what you sent:</strong></p>
          <div style="background: #f5f5f5; padding: 12px; border-radius: 6px; color: #555;">
            ${message.replace(/\n/g, '<br>')}
          </div>

          <br/>
          <p style="color: #888; font-size: 13px;">
            Best regards,<br/>
            <strong>The Team</strong>
          </p>
        </div>
      `,
    })

    return NextResponse.json({ success: true, message: 'Message sent successfully' })
  } catch (error) {
    console.error('Error sending email:', error)
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to send message. Please try again.'
    return NextResponse.json(
      { success: false, message: errorMessage },
      { status: 500 }
    )
  }
}