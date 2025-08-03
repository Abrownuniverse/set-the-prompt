import { useState, useEffect } from 'react'
import { Moon, Sun, User, LogOut, History, Zap, Image } from 'lucide-react'
import { Button } from './ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'
import { Avatar, AvatarFallback } from './ui/avatar'
import blink from '../blink/client'

interface HeaderProps {
  onNavigate: (page: 'home' | 'generator' | 'history' | 'login' | 'veo-json' | 'visual-creator') => void
  currentPage: string
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      setUser(state.user)
      setLoading(state.isLoading)
    })
    return unsubscribe
  }, [])

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    if (newIsDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const handleLogout = () => {
    blink.auth.logout()
  }

  const getUserInitials = (user: any) => {
    if (user?.displayName) {
      return user.displayName.split(' ').map((n: string) => n[0]).join('').toUpperCase()
    }
    if (user?.email) {
      return user.email[0].toUpperCase()
    }
    return 'U'
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {/* Top Row */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Title */}
          <div 
            className="flex items-center space-x-2 sm:space-x-3 cursor-pointer transition-opacity hover:opacity-80"
            onClick={() => onNavigate('home')}
          >
            <div className="h-8 w-8 sm:h-9 sm:w-9 bg-primary rounded-full flex items-center justify-center">
              <img 
                src="/assets/s-logo-white.png" 
                alt="Set The Prompt Logo" 
                className="h-5 w-5 sm:h-6 sm:w-6 object-contain"
              />
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-primary">Set The Prompt</h1>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="h-9 w-9"
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* User Menu */}
            {!loading && (
              <>
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary text-primary-foreground text-sm flex items-center justify-center">
                            <img 
                              src="/assets/s-logo-white.png" 
                              alt="User Avatar" 
                              className="h-4 w-4 object-contain"
                            />
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                      <div className="flex items-center justify-start gap-2 p-2">
                        <div className="flex flex-col space-y-1 leading-none">
                          <p className="font-medium">{user.displayName || 'User'}</p>
                          <p className="w-[200px] truncate text-sm text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => onNavigate('generator')}>
                        <Zap className="mr-2 h-4 w-4" />
                        Generator
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onNavigate('visual-creator')}>
                        <Image className="mr-2 h-4 w-4" />
                        Visual Creator
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onNavigate('history')}>
                        <History className="mr-2 h-4 w-4" />
                        My History
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button 
                    onClick={() => onNavigate('login')}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Sign In
                  </Button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        {currentPage !== 'home' && (
          <div className="flex items-center space-x-1 pb-3 border-b border-border/50">
            <Button
              variant={currentPage === 'generator' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('generator')}
              className="flex items-center space-x-2"
            >
              <Zap className="h-4 w-4" />
              <span className="hidden sm:inline">Generator</span>
            </Button>

            <Button
              variant={currentPage === 'visual-creator' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('visual-creator')}
              className="flex items-center space-x-2"
            >
              <Image className="h-4 w-4" />
              <span className="hidden sm:inline">Visual Creator</span>
            </Button>
            
            {user && (
              <Button
                variant={currentPage === 'history' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('history')}
                className="flex items-center space-x-2"
              >
                <History className="h-4 w-4" />
                <span className="hidden sm:inline">History</span>
              </Button>
            )}
          </div>
        )}
      </div>
    </header>
  )
}