import { useState, useRef, useEffect } from 'react'
import { Download, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import './App.css'

function App() {
  const [memeTemplate, setMemeTemplate] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const memeTemplates = [
    {
      id: 0,
      title: "Stop the Fountain Donations",
      topText: "BOOSTING POSTS WITHOUT TARGETING",
      bottomText: "STOP THE FOUNTAIN DONATIONS",
      subText: "Let Valasys Media UAE handle your ads",
      bgGradient: "from-red-500 to-orange-600",
      emoji: "💸"
    },
    {
      id: 1,
      title: "Wasting Ad Budget",
      topText: "WHEN YOU BOOST WITHOUT STRATEGY",
      bottomText: "YOUR AD BUDGET GOES BYE BYE",
      subText: "Valasys Media UAE - Smart Targeting, Real Results",
      bgGradient: "from-purple-500 to-pink-600",
      emoji: "🚀"
    },
    {
      id: 2,
      title: "Random Targeting",
      topText: "BOOSTING TO EVERYONE",
      bottomText: "REACHING NO ONE WHO MATTERS",
      subText: "Get Strategic with Valasys Media UAE",
      bgGradient: "from-blue-500 to-cyan-600",
      emoji: "🎯"
    },
    {
      id: 3,
      title: "Money Down the Drain",
      topText: "SPENDING ON ADS",
      bottomText: "WITHOUT A TARGETING PLAN",
      subText: "Valasys Media UAE - Your Ad Strategy Partner",
      bgGradient: "from-green-500 to-teal-600",
      emoji: "💰"
    }
  ]

  const currentMeme = memeTemplates[memeTemplate]

  useEffect(() => {
    drawMeme()
  }, [memeTemplate])

  const drawMeme = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 1080
    canvas.height = 1920

    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
    
    const gradientColors: { [key: string]: [string, string] } = {
      'from-red-500 to-orange-600': ['#ef4444', '#ea580c'],
      'from-purple-500 to-pink-600': ['#a855f7', '#db2777'],
      'from-blue-500 to-cyan-600': ['#3b82f6', '#0891b2'],
      'from-green-500 to-teal-600': ['#22c55e', '#0d9488']
    }

    const [color1, color2] = gradientColors[currentMeme.bgGradient]
    gradient.addColorStop(0, color1)
    gradient.addColorStop(1, color2)
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.font = 'bold 180px Arial'
    ctx.textAlign = 'center'
    ctx.fillStyle = 'white'
    ctx.fillText(currentMeme.emoji, canvas.width / 2, 400)

    ctx.font = 'bold 80px Arial'
    ctx.strokeStyle = 'black'
    ctx.lineWidth = 8
    ctx.fillStyle = 'white'
    
    const topWords = currentMeme.topText.split(' ')
    let topLine1 = ''
    let topLine2 = ''
    topWords.forEach((word, i) => {
      if (i < topWords.length / 2) {
        topLine1 += word + ' '
      } else {
        topLine2 += word + ' '
      }
    })
    
    ctx.strokeText(topLine1.trim(), canvas.width / 2, 650)
    ctx.fillText(topLine1.trim(), canvas.width / 2, 650)
    if (topLine2.trim()) {
      ctx.strokeText(topLine2.trim(), canvas.width / 2, 750)
      ctx.fillText(topLine2.trim(), canvas.width / 2, 750)
    }

    const bottomWords = currentMeme.bottomText.split(' ')
    let bottomLine1 = ''
    let bottomLine2 = ''
    bottomWords.forEach((word, i) => {
      if (i < bottomWords.length / 2) {
        bottomLine1 += word + ' '
      } else {
        bottomLine2 += word + ' '
      }
    })

    ctx.strokeText(bottomLine1.trim(), canvas.width / 2, 1200)
    ctx.fillText(bottomLine1.trim(), canvas.width / 2, 1200)
    if (bottomLine2.trim()) {
      ctx.strokeText(bottomLine2.trim(), canvas.width / 2, 1300)
      ctx.fillText(bottomLine2.trim(), canvas.width / 2, 1300)
    }

    ctx.font = 'bold 50px Arial'
    ctx.fillStyle = 'white'
    ctx.strokeStyle = 'black'
    ctx.lineWidth = 4
    
    const subWords = currentMeme.subText.split(' ')
    let subLine1 = ''
    let subLine2 = ''
    subWords.forEach((word, i) => {
      if (i < 4) {
        subLine1 += word + ' '
      } else {
        subLine2 += word + ' '
      }
    })
    
    ctx.strokeText(subLine1.trim(), canvas.width / 2, 1550)
    ctx.fillText(subLine1.trim(), canvas.width / 2, 1550)
    if (subLine2.trim()) {
      ctx.strokeText(subLine2.trim(), canvas.width / 2, 1620)
      ctx.fillText(subLine2.trim(), canvas.width / 2, 1620)
    }

    ctx.font = 'bold 45px Arial'
    ctx.fillStyle = '#fbbf24'
    ctx.strokeStyle = 'black'
    ctx.lineWidth = 3
    ctx.strokeText('VALASYS MEDIA UAE', canvas.width / 2, 1780)
    ctx.fillText('VALASYS MEDIA UAE', canvas.width / 2, 1780)
  }

  const downloadMeme = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = `valasys-meme-${Date.now()}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  const randomizeMeme = () => {
    const randomIndex = Math.floor(Math.random() * memeTemplates.length)
    setMemeTemplate(randomIndex)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4">
            Instagram Story Meme Generator
          </h1>
          <p className="text-xl text-gray-300 mb-2">
            Valasys Media UAE - Digital Marketing Memes
          </p>
          <p className="text-lg text-gray-400">
            Create engaging memes about smart ad targeting
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
              <h2 className="text-2xl font-bold text-white mb-4">Select Template</h2>
              <div className="grid grid-cols-2 gap-4">
                {memeTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setMemeTemplate(template.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      memeTemplate === template.id
                        ? 'border-yellow-400 bg-yellow-400/20'
                        : 'border-white/30 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-4xl mb-2">{template.emoji}</div>
                    <div className="text-white font-semibold text-sm">
                      {template.title}
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
              <h2 className="text-2xl font-bold text-white mb-4">Actions</h2>
              <div className="space-y-3">
                <Button
                  onClick={downloadMeme}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-6 text-lg"
                >
                  <Download className="mr-2" size={24} />
                  Download for Instagram Story
                </Button>
                <Button
                  onClick={randomizeMeme}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 text-lg"
                >
                  <RefreshCw className="mr-2" size={24} />
                  Random Template
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
              <h2 className="text-xl font-bold text-white mb-3">About</h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                Create high-conversion Instagram Story memes for Valasys Media UAE. 
                These memes highlight the importance of strategic ad targeting and 
                professional ad management. Perfect for social media marketing campaigns 
                that educate audiences about avoiding wasted ad spend.
              </p>
            </Card>
          </div>

          <div className="sticky top-8">
            <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
              <h2 className="text-2xl font-bold text-white mb-4">Preview</h2>
              <div className="bg-black rounded-lg p-4 shadow-2xl">
                <canvas
                  ref={canvasRef}
                  className="w-full h-auto rounded-lg shadow-lg"
                  style={{ aspectRatio: '9/16' }}
                />
              </div>
              <p className="text-gray-400 text-sm mt-4 text-center">
                Instagram Story Format (1080x1920)
              </p>
            </Card>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-6 shadow-xl">
            <h3 className="text-2xl font-bold text-black mb-2">
              Stop the Fountain Donations!
            </h3>
            <p className="text-black font-semibold">
              Let Valasys Media UAE handle your ads with precision targeting
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
