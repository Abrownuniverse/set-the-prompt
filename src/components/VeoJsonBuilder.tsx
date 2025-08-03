import { useState } from 'react'
import { ArrowLeft, Copy, Download, Sparkles, RefreshCw } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Textarea } from './ui/textarea'
import { Label } from './ui/label'
import { toast } from 'react-hot-toast'
import { generateVeoPrompt } from '../utils/promptGenerators'

interface VeoJsonBuilderProps {
  onNavigate: (page: 'home' | 'generator' | 'history' | 'login') => void
}

export default function VeoJsonBuilder({ onNavigate }: VeoJsonBuilderProps) {
  const [userInput, setUserInput] = useState('')
  const [generatedJson, setGeneratedJson] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const generateJsonPrompt = async () => {
    if (!userInput.trim()) {
      toast.error('Please enter your video idea first')
      return
    }

    setIsGenerating(true)
    
    try {
      // Simulate AI processing time
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Generate base structure
      const basePrompt = generateVeoPrompt()
      
      // Create enhanced JSON structure based on user input
      const enhancedPrompt = {
        instructions: `Create a cinematic video based on: ${userInput}`,
        scene: userInput.includes('indoor') || userInput.includes('inside') 
          ? `Indoor scene: ${userInput}` 
          : userInput.includes('outdoor') || userInput.includes('outside')
          ? `Outdoor scene: ${userInput}`
          : `${basePrompt.scene} incorporating: ${userInput}`,
        style: userInput.includes('realistic') ? 'photorealistic, cinematic'
          : userInput.includes('animated') ? 'animated, stylized'
          : userInput.includes('documentary') ? 'documentary style, natural'
          : basePrompt.style,
        camera: userInput.includes('close') ? 'close-up shot with shallow depth of field'
          : userInput.includes('wide') ? 'wide establishing shot'
          : userInput.includes('moving') ? 'dynamic tracking shot'
          : basePrompt.camera,
        lighting: userInput.includes('dark') || userInput.includes('night') 
          ? 'dramatic low-key lighting with deep shadows'
          : userInput.includes('bright') || userInput.includes('day')
          ? 'bright natural daylight'
          : basePrompt.lighting,
        vibe: userInput.includes('happy') || userInput.includes('joyful') 
          ? 'joyful, uplifting'
          : userInput.includes('sad') || userInput.includes('melancholy')
          ? 'melancholic, emotional'
          : userInput.includes('exciting') || userInput.includes('action')
          ? 'intense, action-packed'
          : basePrompt.vibe,
        duration: '5-10 seconds',
        resolution: '1080p',
        frameRate: '24fps',
        aspectRatio: '16:9'
      }
      
      setGeneratedJson(JSON.stringify(enhancedPrompt, null, 2))
      toast.success('JSON prompt generated successfully!')
      
    } catch (error) {
      toast.error('Failed to generate JSON prompt')
      console.error('Generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateRandomPrompt = () => {
    const randomPrompts = [
      'A majestic eagle soaring over snow-capped mountains at sunrise',
      'A bustling coffee shop in Paris with people reading newspapers',
      'A child discovering a hidden garden behind an old wooden door',
      'Waves crashing against ancient cliffs during a thunderstorm',
      'A chef preparing pasta in a rustic Italian kitchen',
      'Northern lights dancing over a frozen lake in winter',
      'A vintage train traveling through autumn countryside',
      'A street artist creating a mural on a brick wall'
    ]
    
    const randomPrompt = randomPrompts[Math.floor(Math.random() * randomPrompts.length)]
    setUserInput(randomPrompt)
  }

  const copyToClipboard = async () => {
    if (!generatedJson) return
    
    try {
      await navigator.clipboard.writeText(generatedJson)
      toast.success('JSON copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy JSON')
    }
  }

  const downloadJson = () => {
    if (!generatedJson) return
    
    const blob = new Blob([generatedJson], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'veo-prompt.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    toast.success('JSON file downloaded!')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('home')}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
              <div className="h-6 w-px bg-border"></div>
              <h1 className="text-2xl font-bold text-foreground">
                JSON Prompt Builder for Google Veo
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Introduction */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Create Cinematic Video Prompts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transform your video ideas into structured JSON prompts optimized for Google Veo. 
              Get professional-grade results with detailed scene descriptions, camera work, and styling.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Describe Your Video Idea</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={generateRandomPrompt}
                    className="text-sm"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Random Idea
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="video-idea" className="text-sm font-medium text-foreground">
                    What video do you want to create?
                  </Label>
                  <Textarea
                    id="video-idea"
                    placeholder="e.g., A peaceful morning in a Japanese garden with cherry blossoms falling gently while a monk meditates beside a koi pond..."
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    className="mt-2 min-h-[120px] resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Be specific about the scene, mood, lighting, and any special elements you want to include.
                  </p>
                </div>

                <Button
                  onClick={generateJsonPrompt}
                  disabled={isGenerating || !userInput.trim()}
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generating JSON...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate JSON Prompt
                    </>
                  )}
                </Button>

                {/* Tips */}
                <div className="bg-primary/10 rounded-lg p-4">
                  <h4 className="font-medium text-primary mb-2">💡 Pro Tips:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Include specific details about lighting (golden hour, neon, candlelit)</li>
                    <li>• Mention camera movement (tracking, aerial, close-up)</li>
                    <li>• Describe the mood (peaceful, intense, mysterious)</li>
                    <li>• Specify indoor/outdoor settings for better results</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Output Section */}
            <Card className="border-2 border-border">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Generated JSON Prompt</span>
                  {generatedJson && (
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={copyToClipboard}
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={downloadJson}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {generatedJson ? (
                  <div className="bg-muted/50 rounded-lg p-4">
                    <pre className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed overflow-auto max-h-[400px]">
                      {generatedJson}
                    </pre>
                  </div>
                ) : (
                  <div className="bg-muted/50 rounded-lg p-8 text-center">
                    <div className="text-muted-foreground mb-4">
                      <Sparkles className="h-12 w-12 mx-auto" />
                    </div>
                    <p className="text-muted-foreground">
                      Your structured JSON prompt will appear here after generation
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Example Section */}
          <div className="mt-16">
            <Card className="border border-border">
              <CardHeader>
                <CardTitle>Example JSON Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-4">
                  <pre className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">
{`{
  "instructions": "Create a cinematic video based on: [your idea]",
  "scene": "Detailed scene description",
  "style": "Visual style and aesthetic",
  "camera": "Camera movement and framing",
  "lighting": "Lighting setup and mood",
  "vibe": "Emotional tone and atmosphere",
  "duration": "5-10 seconds",
  "resolution": "1080p",
  "frameRate": "24fps",
  "aspectRatio": "16:9"
}`}
                  </pre>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  This structured format helps Google Veo understand exactly what you want to create, 
                  resulting in more accurate and professional video generation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}