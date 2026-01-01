import { NextRequest } from 'next/server'
import { z } from 'zod'
import crypto from 'crypto'
import { prisma } from '@/lib/prisma'
import { jsonResponse, errorResponse } from '@/lib/api-auth'
import { sendVerificationEmail } from '@/lib/email'

const resendSchema = z.object({
  email: z.string().email('Invalid email address'),
})

function generateSecureToken(): string {
  return crypto.randomBytes(32).toString('hex')
}

export const dynamic = 'force-dynamic'

/**
 * POST /api/auth/resend-verification
 * Resend email verification link to the user
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = resendSchema.parse(body)

    // Find user
    const user = await prisma.user.findUnique({
      where: { email: validatedData.email },
    })

    if (!user) {
      // Don't reveal if user exists or not for security
      return jsonResponse({
        message: 'If the email exists, a verification email has been sent.',
      })
    }

    // Check if already verified
    if (user.emailVerified) {
      return errorResponse('Email is already verified', 400)
    }

    // Generate new verification token
    const verificationToken = generateSecureToken()

    // Update user with new token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerificationToken: verificationToken,
      },
    })

    // Send verification email
    try {
      await sendVerificationEmail(user.email, user.displayName, verificationToken)
      console.log(`Verification email resent to ${user.email}`)
    } catch (emailError) {
      console.error('Failed to send verification email:', emailError)
      return errorResponse('Failed to send verification email. Please try again later.', 500)
    }

    return jsonResponse({
      message: 'Verification email sent successfully',
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(
        'Validation failed',
        400,
        error.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
      )
    }
    console.error('Resend verification error:', error)
    return errorResponse('Failed to resend verification email', 500)
  }
}
