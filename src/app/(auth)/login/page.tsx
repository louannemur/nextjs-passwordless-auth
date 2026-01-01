'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'

export default function LoginPage() {
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()
  const { requestLoginCode, verifyLoginCode } = useAuth()

  // Auto-fill code from URL if present
  const codeFromUrl = searchParams?.get('code')
  if (codeFromUrl && step === 'email') {
    setStep('code')
    setCode(codeFromUrl)
  }

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await requestLoginCode(email)
      setStep('code')
    } catch (err: any) {
      setError(err.message || 'Failed to send login code')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await verifyLoginCode(email, code, rememberMe)
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Invalid code')
    } finally {
      setLoading(false)
    }
  }

  const handleResendCode = async () => {
    setError('')
    setLoading(true)

    try {
      await requestLoginCode(email)
      setError('') // Clear any existing errors
      // Show success message
      alert('New code sent to your email')
    } catch (err: any) {
      setError(err.message || 'Failed to resend code')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <p className="text-sm text-slate-600 mt-2">
              {step === 'email'
                ? 'Enter your email to receive a login code'
                : 'Enter the code sent to your email'
              }
            </p>
          </CardHeader>
          <CardContent>
            {step === 'email' ? (
              <form onSubmit={handleRequestCode} className="space-y-4">
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoFocus
                />
                {error && (
                  <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                    {error}
                  </div>
                )}
                <Button type="submit" fullWidth loading={loading}>
                  Send Login Code
                </Button>
                <p className="text-center text-sm text-slate-600">
                  Don't have an account?{' '}
                  <Link href="/register" className="text-slate-900 font-medium hover:underline">
                    Sign up
                  </Link>
                </p>
              </form>
            ) : (
              <form onSubmit={handleVerifyCode} className="space-y-4">
                <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded-md">
                  Code sent to <strong>{email}</strong>
                  <button
                    type="button"
                    onClick={() => setStep('email')}
                    className="ml-2 text-slate-900 font-medium hover:underline"
                  >
                    Change
                  </button>
                </div>
                <Input
                  label="6-Digit Code"
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  required
                  autoFocus
                  maxLength={6}
                  pattern="\d{6}"
                />
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-slate-700 focus:ring-slate-500 border-slate-300 rounded"
                  />
                  <label htmlFor="rememberMe" className="ml-2 block text-sm text-slate-700">
                    Keep me logged in for 30 days
                  </label>
                </div>
                {error && (
                  <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">
                    {error}
                  </div>
                )}
                <Button type="submit" fullWidth loading={loading}>
                  Verify & Login
                </Button>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={loading}
                    className="text-sm text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    Didn't receive a code? Resend
                  </button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
