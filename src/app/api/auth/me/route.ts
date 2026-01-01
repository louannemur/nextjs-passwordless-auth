import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth, jsonResponse, errorResponse } from '@/lib/api-auth'

export const dynamic = 'force-dynamic'

/**
 * GET /api/auth/me
 * Get the current authenticated user's profile
 * Requires Authorization: Bearer <token> header
 */
export async function GET(request: NextRequest) {
  try {
    const user = requireAuth(request)

    // Get full user data
    const userData = await prisma.user.findUnique({
      where: { id: user.userId },
      select: {
        id: true,
        email: true,
        displayName: true,
        role: true,
        emailVerified: true,
        profilePhoto: true,
        bio: true,
        website: true,
        createdAt: true,
        lastLogin: true,
      },
    })

    if (!userData) {
      return errorResponse('User not found', 404)
    }

    return jsonResponse({ user: userData })
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return errorResponse('No token provided', 401)
    }
    console.error('Get me error:', error)
    return errorResponse('Failed to get user', 500)
  }
}
