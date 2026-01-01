'use client'

import { AuthGuard } from '@/components/AuthGuard'
import { Header } from '@/components/Header'
import { useAuth } from '@/lib/auth-context'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <AuthGuard>
      <Header />
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-8">
            Welcome, {user?.displayName}!
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="text-sm text-slate-600 mb-1">Email</div>
                <div className="text-lg font-semibold text-slate-900">{user?.email}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-sm text-slate-600 mb-1">Role</div>
                <div className="text-lg font-semibold text-slate-900">{user?.role}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-sm text-slate-600 mb-1">Status</div>
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-2 ${user?.emailVerified ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  <div className="text-lg font-semibold text-slate-900">
                    {user?.emailVerified ? 'Verified' : 'Unverified'}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Getting Started</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Welcome to your dashboard! This is a protected route that requires authentication.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Your email has been verified
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  You're logged in with passwordless authentication
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Your session is secured with JWT tokens
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
