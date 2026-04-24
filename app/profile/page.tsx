'use client'

import { useAuth } from '@/components/auth-context'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'

export default function ProfilePage() {
  const { user, loading, isAuthenticated, logout } = useAuth()
  const router = useRouter()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-border border-t-primary"></div>
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  const handleLogout = async () => {
    await logout()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <nav className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="James Fitness Logo"
                width={40}
                height={40}
                className="object-contain"
              />
              <span className="font-[var(--font-oswald)] text-xl font-bold uppercase tracking-wider text-foreground">
                James Fitness
              </span>
            </Link>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-border text-foreground hover:bg-destructive hover:text-white"
            >
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Profile Content */}
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-card p-8 shadow-lg">
          <h1 className="mb-8 font-[var(--font-oswald)] text-3xl font-bold uppercase tracking-wide text-foreground">
            Your Profile
          </h1>

          <div className="grid gap-6 md:grid-cols-2">
            {/* User Information */}
            <div className="rounded-lg border border-border bg-background p-6">
              <h2 className="mb-4 font-[var(--font-oswald)] text-lg font-bold uppercase text-foreground">
                Personal Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground">Name</label>
                  <p className="mt-1 text-lg font-semibold text-foreground">{user?.name}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Email</label>
                  <p className="mt-1 text-lg font-semibold text-foreground">{user?.email}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Phone</label>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {user?.phone || 'Not provided'}
                  </p>
                </div>
              </div>
            </div>

            {/* Subscription Information */}
            <div className="rounded-lg border border-border bg-background p-6">
              <h2 className="mb-4 font-[var(--font-oswald)] text-lg font-bold uppercase text-foreground">
                Subscription
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground">Current Plan</label>
                  <p className="mt-1 text-lg font-semibold text-primary">
                    {user?.plan || 'No plan selected'}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Member Since</label>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {user?.createdAt ? format(new Date(user.createdAt), 'MMMM dd, yyyy') : 'Unknown'}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Last Updated</label>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {user?.updatedAt ? format(new Date(user.updatedAt), 'MMMM dd, yyyy') : 'Unknown'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 space-y-4 border-t border-border pt-8">
            <h2 className="font-[var(--font-oswald)] text-lg font-bold uppercase text-foreground">
              Actions
            </h2>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="outline"
                className="border-border"
              >
                Edit Profile
              </Button>
              <Button
                variant="outline"
                className="border-border"
              >
                Change Password
              </Button>
              <Button
                variant="outline"
                className="border-border"
              >
                View Workouts
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
