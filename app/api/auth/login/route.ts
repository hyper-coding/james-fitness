import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { prisma } from '@/lib/prisma'
import { sendOwnerEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // 1. VALIDATION
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // 2. CHECK IF USER EXISTS
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // 3. COMPARE PASSWORD
    const passwordMatch = await bcrypt.compare(password, user.password)

    if (!passwordMatch) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // 4. SEND EMAIL TO OWNER (non-blocking)
    sendOwnerEmail({
      subject: 'User Login - James Fitness',
      html: `
        <h2>User Login Alert</h2>
        <p><strong>User Email:</strong> ${email}</p>
        <p><strong>User Name:</strong> ${user.name}</p>
        <p><strong>Logged In At:</strong> ${new Date().toLocaleString()}</p>
      `
    }).catch((err: any) => console.error('Failed to send email:', err))

    // 5. RETURN SUCCESS (without password)
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: userWithoutPassword
      },
      { status: 200 }
    )

  } catch (error: any) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: error?.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
