import { useState, useEffect, useCallback } from 'react'
import { Copy, Trash2, Calendar, Tag } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { toast } from 'react-hot-toast'
import blink from '../blink/client'

interface PromptHistory {
  id: string
  userId: string
  categoryId: string
  promptText: string
  generatedAt: string
}

interface Category {
  id: string
  name: string
  description: string
}

export default function HistoryPage() {
  const [history, setHistory] = useState<PromptHistory[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      
      // Load categories first
      const categoriesResult = await blink.db.promptCategories.list()
      setCategories(categoriesResult)

      // Load user's prompt history
      if (user?.id) {
        const historyResult = await blink.db.promptHistory.list({
          where: { userId: user.id },
          orderBy: { generatedAt: 'desc' }
        })
        setHistory(historyResult)
      }
    } catch (error) {
      console.error('Failed to load history:', error)
      toast.error('Failed to load prompt history')
    } finally {
      setLoading(false)
    }
  }, [user?.id])

  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      setUser(state.user)
    })
    return unsubscribe
  }, [])

  useEffect(() => {
    if (user) {
      loadData()
    } else {
      setLoading(false)
    }
  }, [user, loadData])

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId)
    return category?.name || 'Unknown Category'
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success('Prompt copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy prompt')
    }
  }

  const deletePrompt = async (promptId: string) => {
    try {
      await blink.db.promptHistory.delete(promptId)
      setHistory(prev => prev.filter(p => p.id !== promptId))
      toast.success('Prompt deleted successfully')
    } catch (error) {
      console.error('Failed to delete prompt:', error)
      toast.error('Failed to delete prompt')
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">
              <span className="gradient-text">Prompt History</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Sign in to view and manage your saved prompts
            </p>
            <Button 
              onClick={() => blink.auth.login()}
              className="bg-primary hover:bg-primary/90"
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-6">
                <span className="gradient-text">Loading History...</span>
              </h1>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Your Prompt History</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Revisit and manage all your saved creative prompts
            </p>
          </div>

          {/* History List */}
          {history.length === 0 ? (
            <Card className="glass-card">
              <CardContent className="text-center py-16">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Saved Prompts Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start generating and saving prompts to build your creative library
                </p>
                <Button 
                  onClick={() => window.location.hash = '#generator'}
                  className="bg-primary hover:bg-primary/90"
                >
                  Generate Your First Prompt
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {history.map((prompt) => (
                <Card key={prompt.id} className="glass-card hover:shadow-lg transition-all duration-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          <Tag className="h-3 w-3 mr-1" />
                          {getCategoryName(prompt.categoryId)}
                        </Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(prompt.generatedAt)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(prompt.promptText)}
                          className="h-8 w-8 p-0"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => deletePrompt(prompt.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/30 rounded-lg p-4 border-l-4 border-primary/50">
                      <p className="text-base leading-relaxed">{prompt.promptText}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Stats */}
          {history.length > 0 && (
            <Card className="glass-card mt-8">
              <CardContent className="text-center py-6">
                <div className="flex justify-center items-center gap-8">
                  <div>
                    <div className="text-2xl font-bold text-primary">{history.length}</div>
                    <div className="text-sm text-muted-foreground">Total Prompts</div>
                  </div>
                  <div className="h-8 w-px bg-border"></div>
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      {new Set(history.map(h => h.categoryId)).size}
                    </div>
                    <div className="text-sm text-muted-foreground">Categories Used</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}