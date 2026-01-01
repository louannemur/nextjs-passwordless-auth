'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from './ui/Button'

export function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-slate-900">
              Next.js Auth
            </Link>
            {user && (
              <nav className="ml-10 flex space-x-4">
                <Link href="/dashboard" className="text-slate-700 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                  Dashboard
                </Link>
                <Link href="/profile" className="text-slate-700 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                  Profile
                </Link>
                {user.role === 'ADMIN' && (
                  <Link href="/admin" className="text-slate-700 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                    Admin
                  </Link>
                )}
              </nav>
            )}
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm text-slate-600">
                  {user.displayName}
                </span>
                <Button variant="ghost" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
