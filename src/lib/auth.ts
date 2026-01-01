import jwt, { SignOptions } from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

export interface JWTPayload {
  userId: string
  role: string
}

/**
 * Generate a JWT token for authenticated users
 * @param payload - User data to encode in the token (userId and role)
 * @param expiresIn - Token expiration time (default: 7d, can be overridden for "remember me")
 * @returns Signed JWT token string
 */
export function generateToken(payload: JWTPayload, expiresIn?: string): string {
  const options: SignOptions = {
    expiresIn: (expiresIn || JWT_EXPIRES_IN) as any,
  }
  return jwt.sign(payload, JWT_SECRET as string, options)
}

/**
 * Verify and decode a JWT token
 * @param token - JWT token string to verify
 * @returns Decoded payload if valid, null if invalid or expired
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET as string) as JWTPayload
  } catch (error) {
    return null
  }
}

/**
 * Extract token from Authorization header
 * @param authorization - Authorization header value (e.g., "Bearer token123")
 * @returns Token string if valid format, null otherwise
 */
export function extractTokenFromHeader(authorization: string | null): string | null {
  if (!authorization) return null

  const parts = authorization.split(' ')
  if (parts.length !== 2 || parts[0] !== 'Bearer') return null

  return parts[1]
}
