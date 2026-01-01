import Link from 'next/link'
import { Header } from '@/components/Header'
import { Button } from '@/components/ui/Button'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Next.js Passwordless Authentication
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Production-ready passwordless authentication template with magic link email codes.
            No passwords, no complexity—just secure, modern authentication.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button variant="primary" className="text-lg px-8 py-3">
                Get Started
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="secondary" className="text-lg px-8 py-3">
                Login
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🔐</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Passwordless</h3>
            <p className="text-slate-600">
              No password hashing, no password storage, no password reset flows. Authentication via 6-digit email codes.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Modern Stack</h3>
            <p className="text-slate-600">
              Built with Next.js 15, TypeScript, Prisma, Resend, and Tailwind CSS. Production-ready out of the box.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Customizable</h3>
            <p className="text-slate-600">
              Clean, well-documented code. Easy to extend with role-based access control and user profiles.
            </p>
          </div>
        </div>

        <div className="mt-20 bg-white p-12 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h4 className="font-semibold text-slate-900">Magic Link Authentication</h4>
                <p className="text-slate-600">6-digit codes sent via email (15-min expiration)</p>
              </div>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h4 className="font-semibold text-slate-900">Email Verification</h4>
                <p className="text-slate-600">Token-based email verification for new accounts</p>
              </div>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h4 className="font-semibold text-slate-900">JWT Sessions</h4>
                <p className="text-slate-600">Secure token-based authentication (7d or 30d expiration)</p>
              </div>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h4 className="font-semibold text-slate-900">Role-Based Access</h4>
                <p className="text-slate-600">Built-in support for user roles (USER, ADMIN)</p>
              </div>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h4 className="font-semibold text-slate-900">Example UI Components</h4>
                <p className="text-slate-600">Pre-built login, register, and profile pages</p>
              </div>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h4 className="font-semibold text-slate-900">Resend Integration</h4>
                <p className="text-slate-600">Email sending with Resend (works great with Vercel)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
