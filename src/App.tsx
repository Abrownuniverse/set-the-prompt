import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Header from './components/Header'
import HomePage from './components/HomePage'
import GeneratorPage from './components/GeneratorPage'
import HistoryPage from './components/HistoryPage'
import LoginPage from './components/LoginPage'
import VeoJsonBuilder from './components/VeoJsonBuilder'
import VisualCreatorPage from './components/VisualCreatorPage'
import blink from './blink/client'

type Page = 'home' | 'generator' | 'history' | 'login' | 'veo-json' | 'visual-creator'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [user, setUser] = useState<any>(null)
  const [authLoading, setAuthLoading] = useState(true)

  // Auth state management
  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      setUser(state.user)
      setAuthLoading(state.isLoading)
    })
    return unsubscribe
  }, [])

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) as Page
      if (['home', 'generator', 'history', 'login', 'veo-json', 'visual-creator'].includes(hash)) {
        setCurrentPage(hash)
      }
    }

    // Set initial page based on hash
    handleHashChange()
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const handleNavigate = (page: Page) => {
    setCurrentPage(page)
    window.location.hash = page === 'home' ? '' : page
  }

  const renderCurrentPage = () => {
    // Show loading while auth is initializing
    if (authLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      )
    }

    // Show login page if explicitly requested or if user needs auth for protected pages
    if (currentPage === 'login' || (!user && (currentPage === 'generator' || currentPage === 'history'))) {
      return <LoginPage />
    }

    switch (currentPage) {
      case 'generator':
        return <GeneratorPage onNavigate={handleNavigate} />
      case 'visual-creator':
        return <VisualCreatorPage />
      case 'history':
        return <HistoryPage />
      case 'veo-json':
        return <VeoJsonBuilder onNavigate={handleNavigate} />
      default:
        return <HomePage onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'hsl(var(--card))',
            color: 'hsl(var(--card-foreground))',
            border: '1px solid hsl(var(--border))',
          },
        }}
      />
      
      {/* Hide header on login page */}
      {!(currentPage === 'login' || (!user && (currentPage === 'generator' || currentPage === 'history'))) && (
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
      )}
      
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
    </div>
  )
}

export default App