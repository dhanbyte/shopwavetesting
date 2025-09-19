'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function RedirectHandler() {
  const router = useRouter()

  useEffect(() => {
    // Check if user came from search or external link
    const checkRedirect = () => {
      const referrer = document.referrer
      const currentDomain = window.location.hostname
      
      // Check if came from search engines
      const searchEngines = ['google.com', 'bing.com', 'yahoo.com', 'duckduckgo.com']
      const isFromSearch = searchEngines.some(engine => referrer.includes(engine))
      
      // Check if accessing shopwave related domain
      const isShopwaveDomain = currentDomain.includes('shopwave') || 
                              currentDomain.includes('firebaseshopwave')
      
      // Check if URL contains shopwave
      const urlContainsShopwave = window.location.href.includes('shopwave')
      
      // Don't redirect admin pages
      const isAdminPage = window.location.pathname.startsWith('/admin')
      
      if ((isFromSearch || isShopwaveDomain || urlContainsShopwave) && !isAdminPage) {
        // Show redirect message and redirect
        const redirectTimer = setTimeout(() => {
          window.location.href = 'https://dhanbyte.me'
        }, 3000)
        
        // Show redirect notification
        const notification = document.createElement('div')
        notification.innerHTML = `
          <div style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: #1f2937;
            color: white;
            padding: 16px;
            text-align: center;
            z-index: 9999;
            font-family: system-ui;
          ">
            <p>Redirecting to main website in 3 seconds...</p>
            <button onclick="window.location.href='https://dhanbyte.me'" style="
              background: #3b82f6;
              color: white;
              border: none;
              padding: 8px 16px;
              border-radius: 4px;
              margin-left: 8px;
              cursor: pointer;
            ">Go Now</button>
          </div>
        `
        document.body.appendChild(notification)
        
        return () => clearTimeout(redirectTimer)
      }
    }
    
    // Run check after component mounts
    checkRedirect()
  }, [])

  return null
}