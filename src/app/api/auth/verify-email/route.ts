import { NextRequest } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { jsonResponse, errorResponse } from '@/lib/api-auth'

const verifyEmailSchema = z.object({
  token: z.string().min(1, 'Verification token is required'),
})

export const dynamic = 'force-dynamic'

/**
 * POST /api/auth/verify-email
 * Verify email address using the verification token from the email link
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = verifyEmailSchema.parse(body)

    // Find user with this verification token
    const user = await prisma.user.findFirst({
      where: {
        emailVerificationToken: validatedData.token,
        emailVerified: false,
      },
    })

    if (!user) {
      return errorResponse('Invalid or expired verification token', 400)
    }

    // Update user to mark email as verified
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: true,
        emailVerificationToken: null, // Clear the token after verification
      },
    })

    return jsonResponse({
      message: 'Email verified successfully',
      success: true,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(
        'Validation failed',
        400,
        error.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
      )
    }
    console.error('Email verification error:', error)
    return errorResponse('Email verification failed', 500)
  }
}
