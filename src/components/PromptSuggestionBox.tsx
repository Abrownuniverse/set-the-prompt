import { useState } from 'react'
import { Send, Lightbulb, RefreshCw, Copy } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Textarea } from './ui/textarea'
import { toast } from 'react-hot-toast'
import blink from '../blink/client'

interface PromptSuggestionBoxProps {
  className?: string
}

export default function PromptSuggestionBox({ className = '' }: PromptSuggestionBoxProps) {
  const [userPrompt, setUserPrompt] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const generateSuggestion = async () => {
    if (!userPrompt.trim()) {
      toast.error('Please enter a prompt you need help with')
      return
    }

    setIsGenerating(true)
    setAiResponse('')

    try {
      const { text } = await blink.ai.generateText({
        prompt: `You are a helpful AI assistant that specializes in improving and expanding creative prompts. A user has provided the following prompt idea and needs your help to make it better, more specific, or more creative.

User's prompt idea: "${userPrompt.trim()}"

Please help by:
1. Analyzing what they're trying to achieve
2. Suggesting improvements to make it more specific and actionable
3. Providing 2-3 enhanced versions of their prompt
4. Adding creative elements they might not have considered

Keep your response helpful, encouraging, and focused on making their prompt more effective. Format your response in a clear, easy-to-read way.`,
        model: 'gpt-4.1-mini',
        maxTokens: 400
      })

      setAiResponse(text.trim())
      toast.success('AI suggestion generated!')
    } catch (error) {
      console.error('Failed to generate suggestion:', error)
      toast.error('Failed to generate suggestion. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyResponse = async () => {
    if (!aiResponse) return
    
    try {
      await navigator.clipboard.writeText(aiResponse)
      toast.success('Response copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy response')
    }
  }

  const clearAll = () => {
    setUserPrompt('')
    setAiResponse('')
  }

  return (
    <Card className={`glass-card ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Get AI Help with Your Prompt
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Describe what kind of prompt you need, and AI will help you refine and improve it
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* User Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium">What prompt do you need help with?</label>
          <Textarea
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="Example: I need a creative prompt for a social media post about sustainable fashion..."
            className="min-h-[100px] resize-none"
            disabled={isGenerating}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button 
            onClick={generateSuggestion}
            disabled={!userPrompt.trim() || isGenerating}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Getting AI Help...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Get AI Suggestions
              </>
            )}
          </Button>
          
          {(userPrompt || aiResponse) && (
            <Button 
              onClick={clearAll}
              variant="outline"
              disabled={isGenerating}
            >
              Clear
            </Button>
          )}
        </div>

        {/* AI Response */}
        {(aiResponse || isGenerating) && (
          <div className="space-y-3 animate-slide-up">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">AI Suggestions</label>
              {aiResponse && (
                <Button
                  onClick={copyResponse}
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2"
                >
                  <Copy className="h-3 w-3 mr-1" />
                  Copy
                </Button>
              )}
            </div>
            
            <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-primary">
              {isGenerating ? (
                <div className="space-y-3">
                  <div className="h-4 bg-muted-foreground/20 rounded animate-pulse"></div>
                  <div className="h-4 bg-muted-foreground/20 rounded animate-pulse w-4/5"></div>
                  <div className="h-4 bg-muted-foreground/20 rounded animate-pulse w-3/5"></div>
                  <div className="h-4 bg-muted-foreground/20 rounded animate-pulse w-4/5"></div>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {aiResponse}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Help Text */}
        {!aiResponse && !isGenerating && (
          <div className="text-center py-4">
            <Lightbulb className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              Describe your prompt idea above and get personalized AI suggestions to make it better
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}