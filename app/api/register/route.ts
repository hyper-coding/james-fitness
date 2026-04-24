import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { prisma } from '@/lib/prisma'
import { signToken, setAuthCookie } from '@/lib/jwt'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    let body
    try {
      body = await request.json()
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
      return NextResponse.json(
        { error: 'Invalid request format' },
        { status: 400 }
      )
    }

    const { name, email, password, phone, plan } = body

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    let existingUser
    try {
      existingUser = await prisma.user.findUnique({
        where: { email }
      })
    } catch (dbError) {
      console.error('Database error checking user:', dbError)
      return NextResponse.json(
        { error: 'Database connection error. Please try again.' },
        { status: 500 }
      )
    }

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists with this email' },
        { status: 400 }
      )
    }

    // Hash password
    let hashedPassword
    try {
      hashedPassword = await bcrypt.hash(password, 10)
    } catch (hashError) {
      console.error('Password hash error:', hashError)
      return NextResponse.json(
        { error: 'Error processing password' },
        { status: 500 }
      )
    }

    // Create user
    let user
    try {
      user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          phone: phone || null,
          plan: plan || null
        }
      })
    } catch (createError) {
      console.error('User creation error:', createError)
      return NextResponse.json(
        { error: 'Error creating user account' },
        { status: 500 }
      )
    }

    // Generate JWT token
    let token
    try {
      token = await signToken({
        id: user.id,
        email: user.email,
        name: user.name
      })
    } catch (tokenError) {
      console.error('Token generation error:', tokenError)
      return NextResponse.json(
        { error: 'Error creating session token' },
        { status: 500 }
      )
    }

    // Set auth cookie
    try {
      await setAuthCookie(token)
    } catch (cookieError) {
      console.error('Cookie error:', cookieError)
      // Continue anyway - token is generated even if cookie fails
    }

    // Return user data (excluding password)
    const { password: _, ...userWithoutPassword } = user

    // Send emails in background (non-blocking)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
          }
        })

        const userMailOptions = {
          from: process.env.EMAIL_USER,
          to: email,
          subject: 'Welcome to James Fitness!',
          html: `
            <h1>Welcome ${name}!</h1>
            <p>Your account has been created successfully.</p>
            <p><strong>Email:</strong> ${email}</p>
            <p>You can now log in to your account.</p>
          `
        }

        // Only send gym owner email if configured
        if (process.env.OWNER_EMAIL) {
          const ownerMailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.OWNER_EMAIL,
            subject: 'New User Registration',
            html: `
              <h1>New User Registered</h1>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
              <p><strong>Plan:</strong> ${plan || 'Not selected'}</p>
            `
          }
          transporter.sendMail(ownerMailOptions).catch(err => console.error('Owner email failed:', err))
        }

        transporter.sendMail(userMailOptions).catch(err => console.error('User email failed:', err))
      } catch (emailError) {
        console.error('Email service error:', emailError)
      }
    }

    return NextResponse.json(
      { message: 'Account created successfully. You are now logged in.', user: userWithoutPassword },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Signup error:', error)
    const errorMessage = error?.message || 'An unexpected error occurred'
    return NextResponse.json(
      { error: `Server error: ${errorMessage}` },
      { status: 500 }
    )
  }
}