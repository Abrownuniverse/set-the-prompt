// Platform-specific prompt generators

export const generateVeoPrompt = () => {
  const scenes = [
    "A futuristic city at sunset",
    "An ancient forest with mystical creatures",
    "A bustling marketplace in medieval times",
    "A serene underwater coral reef",
    "A space station orbiting Earth",
    "A cozy cabin in snowy mountains",
    "A vibrant street festival at night",
    "A mysterious abandoned library"
  ]

  const styles = [
    "cinematic, sci-fi",
    "fantasy, ethereal",
    "historical, dramatic",
    "nature documentary, peaceful",
    "space opera, epic",
    "cozy, warm",
    "vibrant, energetic",
    "gothic, mysterious"
  ]

  const cameras = [
    "slow pan with wide angle",
    "tracking shot following subject",
    "aerial drone perspective",
    "macro lens close-up",
    "handheld documentary style",
    "smooth dolly movement",
    "360-degree rotation",
    "time-lapse sequence"
  ]

  const lighting = [
    "warm tones with deep shadows",
    "soft natural lighting",
    "dramatic chiaroscuro",
    "golden hour glow",
    "neon-lit atmosphere",
    "moonlight through clouds",
    "studio lighting setup",
    "candlelit ambiance"
  ]

  const vibes = [
    "epic, emotional",
    "peaceful, meditative",
    "intense, action-packed",
    "romantic, dreamy",
    "mysterious, suspenseful",
    "joyful, celebratory",
    "melancholic, nostalgic",
    "adventurous, thrilling"
  ]

  const randomScene = scenes[Math.floor(Math.random() * scenes.length)]
  const randomStyle = styles[Math.floor(Math.random() * styles.length)]
  const randomCamera = cameras[Math.floor(Math.random() * cameras.length)]
  const randomLighting = lighting[Math.floor(Math.random() * lighting.length)]
  const randomVibe = vibes[Math.floor(Math.random() * vibes.length)]

  return {
    scene: randomScene,
    style: randomStyle,
    camera: randomCamera,
    lighting: randomLighting,
    vibe: randomVibe
  }
}

export const generateMidjourneyPrompt = () => {
  const subjects = [
    "A majestic dragon perched on a crystal mountain",
    "A cyberpunk samurai in neon-lit Tokyo",
    "An elegant Victorian mansion in autumn",
    "A steampunk airship floating through clouds",
    "A mystical forest guardian made of bark and moss",
    "A futuristic sports car on an alien highway",
    "A medieval knight in enchanted armor",
    "A bioluminescent jellyfish in deep space"
  ]

  const styles = [
    "hyperrealistic, 8K resolution",
    "oil painting, classical art style",
    "digital art, concept art quality",
    "watercolor, soft and dreamy",
    "photography, professional lighting",
    "anime style, Studio Ghibli inspired",
    "minimalist, clean geometric shapes",
    "surreal, Salvador Dali inspired"
  ]

  const parameters = [
    "--ar 16:9 --v 6",
    "--ar 3:4 --stylize 750",
    "--ar 1:1 --chaos 25",
    "--ar 2:3 --stylize 1000",
    "--ar 16:9 --weird 500",
    "--ar 4:5 --stylize 500",
    "--ar 21:9 --chaos 50",
    "--ar 1:2 --stylize 250"
  ]

  const randomSubject = subjects[Math.floor(Math.random() * subjects.length)]
  const randomStyle = styles[Math.floor(Math.random() * styles.length)]
  const randomParams = parameters[Math.floor(Math.random() * parameters.length)]

  return `${randomSubject}, ${randomStyle} ${randomParams}`
}

export const generateSoraPrompt = () => {
  const scenarios = [
    "A paper airplane transforms into a real plane as it soars through clouds",
    "Time-lapse of a flower blooming in a meadow during golden hour",
    "A cat wearing sunglasses drives a convertible through a desert",
    "Raindrops falling in reverse, flowing upward into storm clouds",
    "A chef's hands preparing sushi with precise, graceful movements",
    "Children's drawings coming to life and dancing on paper",
    "A lighthouse beam cutting through fog on a stormy night",
    "Autumn leaves swirling in a magical spiral, changing colors mid-air"
  ]

  const techniques = [
    "macro lens perspective, shallow depth of field",
    "wide cinematic shot, 35mm film aesthetic",
    "handheld camera with natural movement",
    "smooth tracking shot following the action",
    "aerial drone footage with sweeping motions",
    "close-up with dramatic lighting",
    "time-lapse with smooth transitions",
    "slow motion capture at 120fps"
  ]

  const moods = [
    "whimsical and playful",
    "serene and contemplative",
    "dramatic and intense",
    "magical and enchanting",
    "nostalgic and warm",
    "mysterious and atmospheric",
    "joyful and energetic",
    "peaceful and meditative"
  ]

  const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)]
  const randomTechnique = techniques[Math.floor(Math.random() * techniques.length)]
  const randomMood = moods[Math.floor(Math.random() * moods.length)]

  return `${randomScenario}, ${randomTechnique}, ${randomMood}, 4K resolution, professional cinematography`
}

export const generateOpenAIPrompt = () => {
  const contexts = [
    "You are a creative writing assistant helping to develop compelling characters",
    "You are a business strategist providing innovative solutions",
    "You are a coding mentor explaining complex programming concepts",
    "You are a travel guide creating immersive destination experiences",
    "You are a fitness coach designing personalized workout routines",
    "You are a chef sharing unique recipe combinations",
    "You are a therapist offering mindfulness and wellness advice",
    "You are a teacher making learning fun and engaging"
  ]

  const tasks = [
    "Create a detailed character backstory for a fantasy novel",
    "Develop a marketing strategy for a sustainable fashion brand",
    "Explain machine learning concepts using everyday analogies",
    "Design a 7-day itinerary for exploring hidden gems in Japan",
    "Create a beginner-friendly home workout routine",
    "Invent a fusion recipe combining Italian and Korean cuisines",
    "Guide someone through a 10-minute stress relief meditation",
    "Design an interactive lesson plan for teaching astronomy to kids"
  ]

  const styles = [
    "Be conversational and encouraging",
    "Use clear, step-by-step instructions",
    "Include specific examples and case studies",
    "Make it engaging with storytelling elements",
    "Provide actionable tips and practical advice",
    "Use analogies and metaphors for clarity",
    "Include interactive elements and questions",
    "Keep it concise but comprehensive"
  ]

  const randomContext = contexts[Math.floor(Math.random() * contexts.length)]
  const randomTask = tasks[Math.floor(Math.random() * tasks.length)]
  const randomStyle = styles[Math.floor(Math.random() * styles.length)]

  return `${randomContext}. ${randomTask}. ${randomStyle}.`
}

export const generateGeminiPrompt = () => {
  const domains = [
    "Environmental sustainability and green technology",
    "Space exploration and astronomical discoveries",
    "Artificial intelligence and machine learning applications",
    "Ancient civilizations and archaeological mysteries",
    "Ocean conservation and marine biology",
    "Renewable energy and climate solutions",
    "Neuroscience and brain research breakthroughs",
    "Cultural anthropology and human societies"
  ]

  const approaches = [
    "Analyze the latest trends and provide insights",
    "Compare different perspectives and methodologies",
    "Explain complex concepts in simple terms",
    "Predict future developments and implications",
    "Identify challenges and propose solutions",
    "Explore ethical considerations and impacts",
    "Synthesize information from multiple sources",
    "Create a comprehensive overview with examples"
  ]

  const formats = [
    "Structure as a detailed research summary",
    "Present as an engaging narrative story",
    "Format as a practical how-to guide",
    "Organize as a comparative analysis",
    "Design as an educational presentation",
    "Create as a problem-solving framework",
    "Develop as a future scenario exploration",
    "Build as an interactive Q&A session"
  ]

  const randomDomain = domains[Math.floor(Math.random() * domains.length)]
  const randomApproach = approaches[Math.floor(Math.random() * approaches.length)]
  const randomFormat = formats[Math.floor(Math.random() * formats.length)]

  return `Topic: ${randomDomain}. Task: ${randomApproach}. ${randomFormat}. Include relevant examples, current research, and practical applications.`
}