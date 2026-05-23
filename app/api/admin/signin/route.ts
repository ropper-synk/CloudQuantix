import { NextRequest, NextResponse } from 'next/server'
import { signToken } from '@/lib/jwt'
import { adminDb } from '@/lib/adminDatabase'

// Force this route to use Node.js runtime instead of Edge runtime
export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    console.log('Admin login attempt:', { email, passwordLength: password?.length })

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    const admin = await adminDb.getAdminByEmail(email)

    if (!admin || admin.password !== password) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    const token = signToken({
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: 'admin'
    })

    console.log('Admin login successful')

    return NextResponse.json({
      success: true,
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role
      }
    })
  } catch (error) {
    console.error('Error signing in admin:', error)
    return NextResponse.json(
      { error: 'Failed to sign in' },
      { status: 500 }
    )
  }
}

