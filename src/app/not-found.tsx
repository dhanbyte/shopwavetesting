'use client'
import { useEffect } from 'react'

export default function NotFound() {
  useEffect(() => {
    // Redirect to dhanbyte.me after 2 seconds
    const timer = setTimeout(() => {
      window.location.href = 'https://dhanbyte.me'
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Page not found</p>
        <p className="text-gray-500 mb-4">Redirecting to main website...</p>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
      </div>
    </div>
  )
}