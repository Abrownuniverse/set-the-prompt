import { useState, useEffect } from 'react'
import { Button } from './ui/button'
import blink from '../blink/client'

export default function LoginPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      setUser(state.user)
      setLoading(state.isLoading)
    })
    return unsubscribe
  }, [])

  // If user is already logged in, redirect to generator
  useEffect(() => {
    if (!loading && user) {
      window.location.hash = 'generator'
    }
  }, [user, loading])

  const handleLogin = () => {
    blink.auth.login()
  }

  const handleSignup = () => {
    blink.auth.login() // Same as login for Blink auth
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-sm sm:max-w-md">
        {/* Centered Content */}
        <div className="text-center space-y-6 sm:space-y-8">
          {/* App Title */}
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-3">
              <div className="h-12 w-12 bg-primary rounded-full flex items-center justify-center">
                <img 
                  src="/assets/s-logo-white.png" 
                  alt="Set The Prompt Logo" 
                  className="h-7 w-7 object-contain"
                />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary leading-tight">
              Set The Prompt
            </h1>
          </div>

          {/* Login Buttons */}
          <div className="space-y-3 sm:space-y-4">
            <Button
              onClick={handleLogin}
              className="w-full h-11 sm:h-12 bg-primary hover:bg-primary/90 text-white font-semibold text-sm sm:text-base rounded-lg transition-colors shadow-sm"
            >
              Log in
            </Button>
            
            <Button
              onClick={handleSignup}
              className="w-full h-11 sm:h-12 bg-primary hover:bg-primary/90 text-white font-semibold text-sm sm:text-base rounded-lg transition-colors shadow-sm"
            >
              Sign up for free
            </Button>
          </div>

          {/* Tagline text */}
          <div className="pt-2 sm:pt-4">
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              We help prompt your next big idea
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}