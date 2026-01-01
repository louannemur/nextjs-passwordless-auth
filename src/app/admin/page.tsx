'use client'

import { AuthGuard } from '@/components/AuthGuard'
import { Header } from '@/components/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'

export default function AdminPage() {
  return (
    <AuthGuard allowedRoles={['ADMIN']}>
      <Header />
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-8">Admin Dashboard</h1>

          <Card>
            <CardHeader>
              <CardTitle>Admin-Only Area</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                This page is only accessible to users with the ADMIN role. This demonstrates role-based access control.
              </p>
              <div className="bg-slate-50 p-4 rounded-md">
                <h3 className="font-semibold text-slate-900 mb-2">Example Admin Features:</h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• User management</li>
                  <li>• System settings</li>
                  <li>• Analytics and reporting</li>
                  <li>• Content moderation</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
