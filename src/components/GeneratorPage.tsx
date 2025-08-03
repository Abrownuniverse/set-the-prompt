import { useState, useEffect } from 'react'
import { Copy, Share2, Save, Sparkles, RefreshCw, Lightbulb } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { toast } from 'react-hot-toast'
import blink from '../blink/client'
import PromptSuggestionBox from './PromptSuggestionBox'

interface Category {
  id: string
  name: string
  description: string
}

interface GeneratorPageProps {
  onNavigate?: (page: 'home' | 'generator' | 'history' | 'login' | 'veo-json') => void
}

export default function GeneratorPage({ onNavigate }: GeneratorPageProps = {}) {
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [previousPrompts, setPreviousPrompts] = useState<Set<string>>(new Set())
  const [recentCategories, setRecentCategories] = useState<string[]>([])

  const loadCategories = async () => {
    try {
      const result = await blink.db.promptCategories.list()
      setCategories(result)
    } catch (error) {
      console.error('Failed to load categories:', error)
      toast.error('Failed to load categories')
    }
  }

  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      setUser(state.user)
    })
    return unsubscribe
  }, [])

  useEffect(() => {
    loadCategories()
  }, [])

  // Early return for JSON Prompts category - route directly to VeoJsonBuilder
  if (selectedCategory === 'json-prompts') {
    onNavigate?.('veo-json')
    return null
  }

  const generatePrompt = async (retryCount = 0) => {
    if (!selectedCategory) {
      toast.error('Please select a category first')
      return
    }

    const category = categories.find(c => c.id === selectedCategory)
    if (!category) return

    setIsGenerating(true)
    
    // Clear previous prompt to ensure UI updates and reset state
    setGeneratedPrompt('')
    
    try {
      // Create unique request elements to prevent caching
      const timestamp = Date.now()
      const randomSeed = Math.random().toString(36).substring(2, 15)
      const requestId = `${timestamp}-${randomSeed}`
      
      // Cache-busting elements
      const uniqueElements = [
        `Timestamp: ${new Date().toISOString()}`,
        `Session: ${randomSeed}`,
        `Request: ${requestId}`,
        `Random: ${Math.random()}`
      ]
      
      // Use the EXACT selected category name for strict alignment
      const categoryName = category.name.toLowerCase()
      
      // Construct the AI query using the requested format with strict category alignment
      const strictPrompt = `Give me a creative and original ${categoryName} idea that has not been seen before. Keep it strictly within the category of ${categoryName} and avoid drifting into unrelated topics.`
      
      const { text } = await blink.ai.generateText({
        prompt: `${strictPrompt}\n\n[Cache-busting: ${uniqueElements.join(' | ')}]\n\nCategory Context: ${category.description}\n\nSTRICT REQUIREMENTS:\n- Must be 100% relevant to "${categoryName}" ONLY\n- No mixing with other categories or topics\n- Be creative, unique, and original\n- Provide a specific, actionable ${categoryName}\n- Stay focused on the selected category: ${categoryName}\n- Do not include explanations, just the ${categoryName} itself\n\nGenerate ONE fresh ${categoryName}:`,
        model: 'gpt-4.1-mini',
        maxTokens: 150
      })

      const newPrompt = text.trim()
      
      // Check if the new prompt is identical to any previous prompt
      if ((newPrompt === generatedPrompt || previousPrompts.has(newPrompt)) && retryCount < 3) {
        console.log('Duplicate prompt detected, retrying with fresh request...')
        // Clear state and retry with completely fresh approach
        setPreviousPrompts(new Set())
        return generatePrompt(retryCount + 1)
      }

      // Add to previous prompts to avoid duplicates
      setPreviousPrompts(prev => new Set([...prev, newPrompt]))
      setGeneratedPrompt(newPrompt)
      
      // Track recent categories
      setRecentCategories(prev => {
        const updated = [selectedCategory, ...prev.filter(id => id !== selectedCategory)]
        return updated.slice(0, 5) // Keep only last 5
      })
      
      toast.success(`Fresh ${categoryName} generated!`)
    } catch (error) {
      console.error('Failed to generate prompt:', error)
      toast.error('Failed to generate prompt. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = async () => {
    if (!generatedPrompt) return
    
    try {
      await navigator.clipboard.writeText(generatedPrompt)
      toast.success('Prompt copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy prompt')
    }
  }

  const sharePrompt = async () => {
    if (!generatedPrompt) return

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check out this creative prompt!',
          text: generatedPrompt,
          url: window.location.href
        })
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      copyToClipboard()
    }
  }

  const savePrompt = async () => {
    if (!generatedPrompt || !user || !selectedCategory) {
      toast.error('Please sign in to save prompts')
      return
    }

    try {
      await blink.db.promptHistory.create({
        id: `prompt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: user.id,
        categoryId: selectedCategory,
        promptText: generatedPrompt
      })
      toast.success('Prompt saved to your history!')
    } catch (error) {
      console.error('Failed to save prompt:', error)
      toast.error('Failed to save prompt')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Generate Your Prompt</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-4">
              Choose from categories or get AI help with your own prompt ideas
            </p>
            {categories.length > 0 && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm text-primary font-medium">
                <Sparkles className="h-4 w-4" />
                {categories.length} Categories Available
              </div>
            )}
          </div>

          {/* Main Tabs */}
          <Tabs defaultValue="categories" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="categories" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Category Generator
              </TabsTrigger>
              <TabsTrigger value="suggestions" className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                AI Prompt Help
              </TabsTrigger>
            </TabsList>

            <TabsContent value="categories" className="space-y-8">
              {/* Generator Controls */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Prompt Generator
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Category Selection */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Choose a Category</label>
                    <Select value={selectedCategory} onValueChange={(value) => {
                      setSelectedCategory(value)
                      // Reset all state when category changes to ensure completely fresh prompts
                      setPreviousPrompts(new Set())
                      setGeneratedPrompt('')
                    }}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a prompt category..." />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            <div className="flex flex-col items-start">
                              <span className="font-medium">{category.name}</span>
                              <span className="text-xs text-muted-foreground">{category.description}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Recent Categories */}
                  {recentCategories.length > 0 && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Recently Used</label>
                      <div className="flex flex-wrap gap-2">
                        {recentCategories.map((categoryId) => {
                          const category = categories.find(c => c.id === categoryId)
                          if (!category) return null
                          return (
                            <button
                              key={categoryId}
                              onClick={() => {
                                setSelectedCategory(categoryId)
                                setPreviousPrompts(new Set())
                                setGeneratedPrompt('')
                              }}
                              className={`px-3 py-1.5 text-sm rounded-full border transition-all duration-200 hover:shadow-md ${
                                selectedCategory === categoryId
                                  ? 'bg-primary text-primary-foreground border-primary'
                                  : 'bg-background hover:bg-muted border-border'
                              }`}
                            >
                              {category.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Generate Button */}
                  <Button 
                    onClick={generatePrompt}
                    disabled={!selectedCategory || isGenerating}
                    className={`w-full bg-primary hover:bg-primary/90 text-lg py-6 transition-all duration-300 ${
                      isGenerating ? 'animate-pulse-glow' : 'hover:shadow-lg hover:scale-[1.02]'
                    }`}
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                        Creating Fresh Prompt...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-5 w-5" />
                        Generate Prompt
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Generated Prompt Display */}
              {(generatedPrompt || isGenerating) && (
                <Card className="glass-card animate-slide-up">
                  <CardHeader>
                    <CardTitle className="text-xl">
                      {isGenerating ? 'Generating Your Prompt...' : 'Your Generated Prompt'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-muted/50 rounded-lg p-6 border-l-4 border-primary">
                      {isGenerating ? (
                        <div className="space-y-3">
                          <div className="h-4 bg-muted-foreground/20 rounded animate-pulse"></div>
                          <div className="h-4 bg-muted-foreground/20 rounded animate-pulse w-4/5"></div>
                          <div className="h-4 bg-muted-foreground/20 rounded animate-pulse w-3/5"></div>
                        </div>
                      ) : (
                        <p className="text-lg leading-relaxed">{generatedPrompt}</p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    {!isGenerating && (
                      <div className="flex flex-wrap gap-3">
                        <Button 
                          onClick={copyToClipboard}
                          variant="outline"
                          className="flex-1 sm:flex-none hover:shadow-md transition-all duration-200"
                        >
                          <Copy className="mr-2 h-4 w-4" />
                          Copy
                        </Button>
                        
                        <Button 
                          onClick={sharePrompt}
                          variant="outline"
                          className="flex-1 sm:flex-none hover:shadow-md transition-all duration-200"
                        >
                          <Share2 className="mr-2 h-4 w-4" />
                          Share
                        </Button>
                        
                        {user && (
                          <Button 
                            onClick={savePrompt}
                            variant="outline"
                            className="flex-1 sm:flex-none hover:shadow-md transition-all duration-200"
                          >
                            <Save className="mr-2 h-4 w-4" />
                            Save
                          </Button>
                        )}
                        
                        <Button 
                          onClick={generatePrompt}
                          disabled={isGenerating}
                          className="flex-1 sm:flex-none bg-primary hover:bg-primary/90 hover:shadow-md transition-all duration-200"
                        >
                          <RefreshCw className={`mr-2 h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                          Regenerate
                        </Button>
                      </div>
                    )}

                    {!user && (
                      <div className="text-center p-4 bg-muted/30 rounded-lg">
                        <p className="text-sm text-muted-foreground">
                          <Button 
                            variant="link" 
                            className="p-0 h-auto text-primary"
                            onClick={() => blink.auth.login()}
                          >
                            Sign in
                          </Button>
                          {' '}to save prompts to your history
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Empty State */}
              {!generatedPrompt && !isGenerating && (
                <Card className="glass-card">
                  <CardContent className="text-center py-16">
                    <Sparkles className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Ready to Generate</h3>
                    <p className="text-muted-foreground mb-8">
                      Select a category above and click "Generate Prompt" to get started
                    </p>
                    
                    {/* Popular Categories */}
                    {categories.length > 0 && (
                      <div className="max-w-2xl mx-auto">
                        <h4 className="text-sm font-medium text-muted-foreground mb-4">Popular Categories</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {categories.slice(0, 6).map((category) => (
                            <button
                              key={category.id}
                              onClick={() => {
                                setSelectedCategory(category.id)
                                setPreviousPrompts(new Set())
                                setGeneratedPrompt('')
                              }}
                              className="p-3 text-left bg-muted/30 hover:bg-muted/50 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-200 hover:shadow-md group"
                            >
                              <div className="font-medium text-sm group-hover:text-primary transition-colors">
                                {category.name}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                {category.description}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="suggestions" className="space-y-8">
              <PromptSuggestionBox />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}