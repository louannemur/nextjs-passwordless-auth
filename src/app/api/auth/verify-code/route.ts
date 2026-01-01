import { NextRequest } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { generateToken } from '@/lib/auth'
import { jsonResponse, errorResponse } from '@/lib/api-auth'

const verifyCodeSchema = z.object({
  email: z.string().email('Invalid email address'),
  code: z.string().length(6, 'Code must be 6 digits'),
  rememberMe: z.boolean().optional().default(false),
})

export const dynamic = 'force-dynamic'

/**
 * POST /api/auth/verify-code
 * Verify the login code and issue a JWT token
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = verifyCodeSchema.parse(body)

    // Find user with matching email
    const user = await prisma.user.findUnique({
      where: { email: validatedData.email },
      select: {
        id: true,
        email: true,
        displayName: true,
        role: true,
        emailVerified: true,
        loginCode: true,
        loginCodeExpires: true,
        createdAt: true,
        profilePhoto: true,
        bio: true,
        website: true,
      },
    })

    if (!user) {
      return errorResponse('Invalid email or code', 401)
    }

    // Check if login code exists and matches
    if (!user.loginCode || user.loginCode !== validatedData.code) {
      return errorResponse('Invalid email or code', 401)
    }

    // Check if login code has expired
    if (!user.loginCodeExpires || user.loginCodeExpires < new Date()) {
      return errorResponse('Login code has expired. Please request a new one.', 401)
    }

    // Clear the login code and mark email as verified
    await prisma.user.update({
      where: { id: user.id },
      data: {
        loginCode: null,
        loginCodeExpires: null,
        emailVerified: true,
        lastLogin: new Date(),
      },
    })

    // Generate token with appropriate expiration
    // If rememberMe is true, token expires in 30 days, otherwise 7 days
    const expiresIn = validatedData.rememberMe ? '30d' : '7d'
    const token = generateToken(
      { userId: user.id, role: user.role },
      expiresIn
    )

    console.log(`User logged in: ${user.email}`)

    return jsonResponse({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        emailVerified: true,
        createdAt: user.createdAt,
        profilePhoto: user.profilePhoto,
        bio: user.bio,
        website: user.website,
      },
      token,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(
        'Validation failed',
        400,
        error.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
      )
    }
    console.error('Verify code error:', error)
    return errorResponse('Login failed', 500)
  }
}
