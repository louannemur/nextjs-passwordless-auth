import { NextRequest } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { jsonResponse, errorResponse } from '@/lib/api-auth'
import { sendLoginCodeEmail } from '@/lib/email'

const requestCodeSchema = z.object({
  email: z.string().email('Invalid email address'),
  displayName: z.string().min(2, 'Display name must be at least 2 characters').optional(),
})

function generateLoginCode(): string {
  // Generate a 6-digit code
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export const dynamic = 'force-dynamic'

/**
 * POST /api/auth/request-code
 * Request a login code for passwordless authentication
 * If user doesn't exist and displayName is provided, creates a new user
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = requestCodeSchema.parse(body)

    // Check if user exists
    let user = await prisma.user.findUnique({
      where: { email: validatedData.email },
      select: {
        id: true,
        email: true,
        displayName: true,
        role: true,
        emailVerified: true,
      },
    })

    // If user doesn't exist and we have displayName, create a new user
    if (!user) {
      if (!validatedData.displayName) {
        return errorResponse(
          'New user registration requires displayName',
          400
        )
      }

      // Create new user with default USER role
      user = await prisma.user.create({
        data: {
          email: validatedData.email,
          displayName: validatedData.displayName,
          role: 'USER',
          emailVerified: false,
        },
        select: {
          id: true,
          email: true,
          displayName: true,
          role: true,
          emailVerified: true,
        },
      })

      console.log(`New user created: ${user.email}`)
    }

    // Generate login code
    const loginCode = generateLoginCode()
    const loginCodeExpires = new Date(Date.now() + 15 * 60 * 1000) // 15 minutes

    // Store login code
    await prisma.user.update({
      where: { id: user.id },
      data: {
        loginCode,
        loginCodeExpires,
      },
    })

    // Send login code email
    try {
      await sendLoginCodeEmail(user.email, user.displayName, loginCode)
      console.log(`Login code sent to ${user.email}`)
    } catch (emailError) {
      console.error('Failed to send login code email:', emailError)
      // Don't fail the request if email fails
    }

    return jsonResponse({
      message: 'Login code sent to your email',
      email: user.email,
      // Include code in dev mode for testing
      ...(process.env.NODE_ENV === 'development' && {
        code: loginCode,
        expires: loginCodeExpires.toISOString()
      })
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(
        'Validation failed',
        400,
        error.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
      )
    }
    console.error('Request code error:', error)
    return errorResponse('Failed to send login code', 500)
  }
}
