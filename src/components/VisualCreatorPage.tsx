import { useState } from 'react'
import { Copy, Download, Sparkles, RefreshCw, Image as ImageIcon } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { toast } from 'react-hot-toast'

const STYLE_OPTIONS = [
  { value: 'digital-art', label: 'Digital Art', prompt: 'digital art style, vibrant colors, detailed' },
  { value: 'futuristic-fashion', label: 'Futuristic Fashion', prompt: 'futuristic fashion design, sleek, modern, avant-garde' },
  { value: 'concept-design', label: 'Concept Design', prompt: 'concept art, detailed design, professional illustration' },
  { value: 'minimal-poster', label: 'Minimal Poster', prompt: 'minimal poster design, clean, simple, geometric' },
  { value: 'abstract-scene', label: 'Abstract Scene', prompt: 'abstract art, flowing forms, artistic composition' }
]

export default function VisualCreatorPage() {
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('')
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [finalPrompt, setFinalPrompt] = useState('')

  const generateImage = async () => {
    if (!prompt.trim()) {
      toast.error('Please describe your idea first')
      return
    }

    if (!selectedStyle) {
      toast.error('Please select a style')
      return
    }

    setIsGenerating(true)
    setGeneratedImage(null)

    try {
      const styleOption = STYLE_OPTIONS.find(s => s.value === selectedStyle)
      const combinedPrompt = `${prompt}, ${styleOption?.prompt || ''}`
      setFinalPrompt(combinedPrompt)

      // Call Hugging Face Inference API
      const response = await fetch('https://api-inference.huggingface.co/models/kandinsky-community/kandinsky-2-2', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_HUGGINGFACE_API_KEY || 'YOUR_HUGGINGFACE_API_KEY'}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: combinedPrompt
        })
      })

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`)
      }

      // Convert response to blob and create object URL
      const blob = await response.blob()
      const imageUrl = URL.createObjectURL(blob)
      setGeneratedImage(imageUrl)
      
      toast.success('Image generated successfully!')
    } catch (error) {
      console.error('Failed to generate image:', error)
      toast.error('Failed to generate image. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyPrompt = async () => {
    if (!finalPrompt) return
    
    try {
      await navigator.clipboard.writeText(finalPrompt)
      toast.success('Prompt copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy prompt')
    }
  }

  const downloadImage = () => {
    if (!generatedImage) return

    const link = document.createElement('a')
    link.href = generatedImage
    link.download = `visual-creator-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    toast.success('Image downloaded!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Visual Creator</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-4">
              Generate stunning AI images using Kandinsky 2.2
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm text-primary font-medium">
              <ImageIcon className="h-4 w-4" />
              Powered by Hugging Face
            </div>
          </div>

          {/* Generator Form */}
          <Card className="glass-card mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Create Your Image
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Prompt Input */}
              <div className="space-y-2">
                <Label htmlFor="prompt">Describe your idea</Label>
                <Input
                  id="prompt"
                  placeholder="A serene landscape with mountains and a lake at sunset..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full"
                />
              </div>

              {/* Style Selection */}
              <div className="space-y-2">
                <Label>Choose a style</Label>
                <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an art style..." />
                  </SelectTrigger>
                  <SelectContent>
                    {STYLE_OPTIONS.map((style) => (
                      <SelectItem key={style.value} value={style.value}>
                        {style.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Generate Button */}
              <Button 
                onClick={generateImage}
                disabled={!prompt.trim() || !selectedStyle || isGenerating}
                className={`w-full bg-primary hover:bg-primary/90 text-lg py-6 transition-all duration-300 ${
                  isGenerating ? 'animate-pulse-glow' : 'hover:shadow-lg hover:scale-[1.02]'
                }`}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                    Generating Image...
                  </>
                ) : (
                  <>
                    <ImageIcon className="mr-2 h-5 w-5" />
                    Generate Image
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Generated Image Display */}
          {(generatedImage || isGenerating) && (
            <Card className="glass-card animate-slide-up">
              <CardHeader>
                <CardTitle className="text-xl">
                  {isGenerating ? 'Creating Your Image...' : 'Your Generated Image'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-muted/50 rounded-lg p-6 border-l-4 border-primary">
                  {isGenerating ? (
                    <div className="aspect-square bg-muted-foreground/20 rounded-lg animate-pulse flex items-center justify-center">
                      <div className="text-center">
                        <RefreshCw className="h-12 w-12 animate-spin text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Generating your image...</p>
                      </div>
                    </div>
                  ) : generatedImage ? (
                    <div className="text-center">
                      <img 
                        src={generatedImage} 
                        alt="Generated artwork"
                        className="max-w-full h-auto rounded-lg shadow-lg mx-auto"
                        style={{ maxHeight: '512px' }}
                      />
                    </div>
                  ) : null}
                </div>

                {/* Action Buttons */}
                {!isGenerating && generatedImage && (
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      onClick={copyPrompt}
                      variant="outline"
                      className="flex-1 sm:flex-none hover:shadow-md transition-all duration-200"
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy Prompt
                    </Button>
                    
                    <Button 
                      onClick={downloadImage}
                      variant="outline"
                      className="flex-1 sm:flex-none hover:shadow-md transition-all duration-200"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    
                    <Button 
                      onClick={generateImage}
                      disabled={isGenerating}
                      className="flex-1 sm:flex-none bg-primary hover:bg-primary/90 hover:shadow-md transition-all duration-200"
                    >
                      <RefreshCw className={`mr-2 h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                      Regenerate
                    </Button>
                  </div>
                )}

                {/* Prompt Display */}
                {finalPrompt && !isGenerating && (
                  <div className="bg-muted/30 rounded-lg p-4">
                    <Label className="text-sm font-medium text-muted-foreground">Generated with prompt:</Label>
                    <p className="text-sm mt-1 font-mono">{finalPrompt}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Empty State */}
          {!generatedImage && !isGenerating && (
            <Card className="glass-card">
              <CardContent className="text-center py-16">
                <ImageIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Ready to Create</h3>
                <p className="text-muted-foreground mb-8">
                  Describe your idea and select a style to generate stunning AI artwork
                </p>
                
                {/* Style Preview */}
                <div className="max-w-2xl mx-auto">
                  <h4 className="text-sm font-medium text-muted-foreground mb-4">Available Styles</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {STYLE_OPTIONS.map((style) => (
                      <button
                        key={style.value}
                        onClick={() => setSelectedStyle(style.value)}
                        className={`p-3 text-left bg-muted/30 hover:bg-muted/50 rounded-lg border transition-all duration-200 hover:shadow-md group ${
                          selectedStyle === style.value 
                            ? 'border-primary bg-primary/10' 
                            : 'border-border/50 hover:border-primary/50'
                        }`}
                      >
                        <div className={`font-medium text-sm transition-colors ${
                          selectedStyle === style.value 
                            ? 'text-primary' 
                            : 'group-hover:text-primary'
                        }`}>
                          {style.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* API Key Notice */}
          <Card className="glass-card mt-8">
            <CardContent className="text-center py-6">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> To use this feature, you'll need a Hugging Face API key. 
                Set the <code className="bg-muted px-1 rounded">VITE_HUGGINGFACE_API_KEY</code> environment variable 
                or replace the placeholder in the code.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}