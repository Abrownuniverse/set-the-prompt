import { ArrowRight, ChevronDown, Play, Copy, ExternalLink } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { useState } from 'react'
import { toast } from 'react-hot-toast'
import { 
  generateVeoPrompt, 
  generateMidjourneyPrompt, 
  generateSoraPrompt, 
  generateOpenAIPrompt, 
  generateGeminiPrompt 
} from '../utils/promptGenerators'

interface HomePageProps {
  onNavigate: (page: 'generator' | 'login' | 'veo-json') => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('')
  const [promptPlatform, setPromptPlatform] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handlePlatformClick = async (platformName: string) => {
    setIsGenerating(true)
    setPromptPlatform(platformName)
    
    try {
      let prompt = ''
      
      switch (platformName) {
        case 'Google Veo': {
          const veoData = generateVeoPrompt()
          prompt = JSON.stringify(veoData, null, 2)
          break
        }
        case 'Midjourney':
          prompt = generateMidjourneyPrompt()
          break
        case 'Sora':
          prompt = generateSoraPrompt()
          break
        case 'OpenAI':
          prompt = generateOpenAIPrompt()
          break
        case 'Gemini':
          prompt = generateGeminiPrompt()
          break
        default:
          prompt = 'Platform not supported yet'
      }
      
      setGeneratedPrompt(prompt)
      toast.success(`${platformName} prompt generated!`)
      
      // Scroll to the generated prompt section
      setTimeout(() => {
        const element = document.getElementById('generated-prompt')
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
      
    } catch (error) {
      toast.error('Failed to generate prompt')
      console.error('Prompt generation error:', error)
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

  const supportedPlatforms = [
    { name: 'Google Veo', icon: '🎬' },
    { name: 'Midjourney', icon: '🎨' },
    { name: 'Sora', icon: '🎭' },
    { name: 'OpenAI', icon: '🤖' },
    { name: 'Gemini', icon: '💎' }
  ]

  const howItWorksSteps = [
    {
      number: '1',
      title: 'Pick your platform',
      description: 'Choose from Veo, Midjourney, Sora, and more'
    },
    {
      number: '2', 
      title: 'Tell us your idea',
      description: 'Describe what you want to create'
    },
    {
      number: '3',
      title: 'Copy & paste your perfect prompt',
      description: 'Get optimized prompts ready to use'
    }
  ]

  const promptExamples = [
    {
      platform: 'Google Veo',
      prompt: 'A cinematic wide shot of a bustling Tokyo street at night, neon signs reflecting on wet pavement, shot with a 35mm lens, shallow depth of field, vibrant colors, photorealistic style.',
      category: 'Video Generation'
    },
    {
      platform: 'Midjourney',
      prompt: 'Minimalist product photography of a sleek wireless headphone on a clean white surface, soft natural lighting, professional studio setup, high resolution, commercial style.',
      category: 'Image Generation'
    },
    {
      platform: 'Sora',
      prompt: 'Time-lapse of a flower blooming in a meadow during golden hour, macro lens perspective, gentle breeze moving petals, warm natural lighting, 4K resolution.',
      category: 'Video Creation'
    },
    {
      platform: 'Brainstorm',
      prompt: 'Innovative sustainable packaging solutions for e-commerce that reduce environmental impact while maintaining product protection and brand appeal.',
      category: 'Business Ideas'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-24 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 text-foreground leading-tight">
            Prompt Like a Pro—Even If You're{' '}
            <span className="gradient-text">New to AI</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            From quick ideas to studio-grade AI visuals, we help you say the right thing to get the best results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-lg px-12 py-6 shadow-lg"
              onClick={() => onNavigate('generator')}
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-12 py-6 border-2 hover:border-primary hover:text-primary dark:text-white dark:hover:text-white dark:border-white/20 dark:hover:border-primary"
              onClick={() => scrollToSection('what-we-support')}
            >
              Explore Tools
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* What We Support Section */}
      <section id="what-we-support" className="container mx-auto px-4 py-20 bg-muted/30">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            What We Support
          </h2>
          
          <div className="flex flex-wrap justify-center items-center gap-12 mb-8">
            {supportedPlatforms.map((platform, index) => (
              <div key={index} className="flex flex-col items-center space-y-3">
                <button
                  onClick={() => handlePlatformClick(platform.name)}
                  disabled={isGenerating}
                  className="w-16 h-16 bg-muted rounded-full flex items-center justify-center text-2xl grayscale hover:grayscale-0 hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {platform.icon}
                </button>
                <span className="text-sm font-medium text-muted-foreground">{platform.name}</span>
              </div>
            ))}
          </div>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tap into the most popular models with curated prompts tailored for each.
          </p>
        </div>
      </section>

      {/* Generated Prompt Display Section */}
      {(generatedPrompt || isGenerating) && (
        <section id="generated-prompt" className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-primary/20 shadow-lg">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">
                    {isGenerating ? 'Generating...' : `${promptPlatform} Prompt`}
                  </h3>
                  <p className="text-muted-foreground">
                    {isGenerating ? 'Creating your tailored prompt...' : 'Ready to copy and use!'}
                  </p>
                </div>

                <div className="bg-muted/50 rounded-lg p-6 mb-6">
                  {isGenerating ? (
                    <div className="space-y-3">
                      <div className="h-4 bg-muted rounded animate-pulse"></div>
                      <div className="h-4 bg-muted rounded animate-pulse w-4/5"></div>
                      <div className="h-4 bg-muted rounded animate-pulse w-3/5"></div>
                    </div>
                  ) : (
                    <pre className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">
                      {generatedPrompt}
                    </pre>
                  )}
                </div>

                {!isGenerating && generatedPrompt && (
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      onClick={copyToClipboard}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy Prompt
                    </Button>
                    
                    <Button 
                      variant="outline"
                      className="dark:text-white dark:hover:text-white dark:border-white/20 dark:hover:border-primary"
                      onClick={() => onNavigate('generator')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Try Generator
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Featured Tool Callout */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-border shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-12 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Featured Tool: JSON Prompt Builder for Google Veo
              </h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Need cinematic, structured video prompts? Try our JSON tab made just for Veo.
              </p>
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 px-8 py-4"
                onClick={() => onNavigate('veo-json')}
              >
                <Play className="mr-2 h-5 w-5" />
                Try It Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-20 bg-muted/30">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-foreground">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {howItWorksSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 border-2 border-primary rounded-full flex items-center justify-center mb-6">
                    <span className="text-2xl font-bold text-primary">{step.number}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-border transform translate-x-6"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prompt Examples Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-foreground">
            Prompt Examples
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {promptExamples.map((example, index) => (
              <Card key={index} className="text-left border hover:border-primary/50 transition-colors duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-foreground">{example.platform}</h3>
                      <span className="text-sm text-muted-foreground">{example.category}</span>
                    </div>
                    <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground dark:text-white/70 dark:hover:text-white">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-foreground leading-relaxed text-sm">
                    {example.prompt}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground">
            Start prompting smarter today.
          </h2>
          <Button 
            size="lg"
            className="bg-primary hover:bg-primary/90 text-lg px-16 py-6 shadow-lg"
            onClick={() => onNavigate('generator')}
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  )
}