'use client'

import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { LogOut, User } from 'lucide-react'

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { data: session } = useSession()

  // Don't show header on auth pages
  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register') || pathname.startsWith('/error')

  if (isAuthPage) {
    return <>{children}</>
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: '/login' })
  }

  return (
    <div className="min-h-screen">
      <header className="stewardship-gradient shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">
                Biblical Stewardship Budget
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8 items-center">
              <a href="/" className="text-white hover:text-blue-200 transition-colors">
                Dashboard
              </a>
              <a href="/income" className="text-white hover:text-blue-200 transition-colors">
                Income
              </a>
              <a href="/budget" className="text-white hover:text-blue-200 transition-colors">
                Budget
              </a>
              <a href="/giving" className="text-white hover:text-blue-200 transition-colors">
                Giving
              </a>
              <a href="/actions" className="text-white hover:text-blue-200 transition-colors">
                Actions
              </a>
              <a href="/reports" className="text-white hover:text-blue-200 transition-colors">
                Reports
              </a>
              <a href="/settings" className="text-white hover:text-blue-200 transition-colors">
                Settings
              </a>

              {session?.user && (
                <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-blue-400">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-white" />
                    <span className="text-white text-sm">
                      {session.user.name || session.user.email}
                    </span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center space-x-1 text-white hover:text-blue-200 transition-colors"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}
