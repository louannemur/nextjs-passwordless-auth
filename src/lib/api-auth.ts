import { NextRequest } from 'next/server'
import { verifyToken, extractTokenFromHeader, type JWTPayload } from './auth'

export interface AuthenticatedRequest extends NextRequest {
  user?: JWTPayload
}

/**
 * Verify authentication from request headers
 * Returns user payload if authenticated, null otherwise
 */
export function getAuthUser(request: NextRequest): JWTPayload | null {
  const authorization = request.headers.get('authorization')
  const token = extractTokenFromHeader(authorization)

  if (!token) return null

  return verifyToken(token)
}

/**
 * Require authentication - throws error if not authenticated
 */
export function requireAuth(request: NextRequest): JWTPayload {
  const user = getAuthUser(request)

  if (!user) {
    throw new Error('Unauthorized')
  }

  return user
}

/**
 * Create JSON response helper
 */
export function jsonResponse(data: any, status: number = 200) {
  return Response.json(data, { status })
}

/**
 * Create error response helper
 */
export function errorResponse(error: string, status: number = 400, details?: any) {
  return Response.json({ error, ...(details && { details }) }, { status })
}
