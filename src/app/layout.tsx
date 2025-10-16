import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Biblical Stewardship Budget',
  description: 'Honor God with faithful financial stewardship',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Biblical Stewardship Budget',
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'BSB',
  }
}

export function generateViewport() {
  return {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: '#0ea5e9'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="min-h-screen">
          <header className="stewardship-gradient shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-6">
                <div className="flex items-center">
                  <h1 className="text-2xl font-bold text-white">
                    Biblical Stewardship Budget
                  </h1>
                </div>
                <nav className="hidden md:flex space-x-8">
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
                  <a href="/reports" className="text-white hover:text-blue-200 transition-colors">
                    Reports
                  </a>
                  <a href="/settings" className="text-white hover:text-blue-200 transition-colors">
                    Settings
                  </a>
                </nav>
              </div>
            </div>
          </header>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
