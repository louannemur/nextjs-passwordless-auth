'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

export interface User {
  id: string
  email: string
  displayName: string
  role: 'USER' | 'ADMIN'
  emailVerified: boolean
  profilePhoto?: string | null
  bio?: string | null
  website?: string | null
}

interface AuthContextType {
  user: User | null
  token: string | null
  loading: boolean
  requestLoginCode: (email: string, displayName?: string) => Promise<void>
  verifyLoginCode: (email: string, code: string, rememberMe?: boolean) => Promise<void>
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Load token and user from localStorage on mount
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')

    if (storedToken && storedUser) {
      setToken(storedToken)
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  /**
   * Request a login code to be sent to the email address
   * If the user doesn't exist and displayName is provided, creates a new user
   */
  const requestLoginCode = async (email: string, displayName?: string) => {
    const response = await fetch('/api/auth/request-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, displayName }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Failed to request login code')
    }

    // Code has been sent to email (or logged to console in dev mode)
  }

  /**
   * Verify the login code and authenticate the user
   * @param email - User's email address
   * @param code - 6-digit code from email
   * @param rememberMe - If true, token expires in 30 days instead of 7 days
   */
  const verifyLoginCode = async (email: string, code: string, rememberMe: boolean = false) => {
    const response = await fetch('/api/auth/verify-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code, rememberMe }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Invalid code')
    }

    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
  }

  /**
   * Logout the user and redirect to login page
   */
  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  /**
   * Update the user data in state and localStorage
   */
  const updateUser = (updatedUser: User) => {
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, requestLoginCode, verifyLoginCode, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * Hook to access auth context
 * Must be used within AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
