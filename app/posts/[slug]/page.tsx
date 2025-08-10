"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, Share2, Menu, X } from "lucide-react"
import Link from "next/link"

// Mock data - in real app this would come from CMS/API
const mockPost = {
  id: "1",
  slug: "first-love-letter",
  title: "First Love Letter",
  subtitle: "A Journey Through Digital Romance",
  version: "1.87.1",
  date: "03.27.2025",
  readingTime: "8 min read",
  category: "Journal",
  period: {
    id: "love-period",
    name: "Love",
    dateRange: "Jan 2024 — Apr 2024",
    keywords: ["Romance", "Poetry", "Intimacy", "Connection", "Vulnerability", "Growth"],
    theme: "Love" as const,
  },
  heroMedia: {
    type: "image" as const,
    url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-DKZ4DLkTZtHcPQ4bRkFuKtIAr0Fwo7.png",
    fallback: "/placeholder.svg?height=400&width=600&text=Love+Letter+Hero",
  },
  content: `
# The Art of Digital Romance

In an age where love letters have transformed from handwritten notes to carefully crafted messages, we find ourselves navigating the delicate balance between authentic emotion and digital expression.

## The Evolution of Intimate Communication

Love has always found a way to express itself through the medium of its time. From cave paintings to papyrus scrolls, from handwritten letters to telegrams, and now to digital messages that can traverse the globe in milliseconds.

### The Poetry of Pixels

> "In every pixel of a digital love letter lies the same yearning that once filled ink-stained pages." — Anonymous

The transition to digital communication hasn't diminished the power of romantic expression; it has simply given it new forms. Emojis become modern hieroglyphs of affection, and carefully chosen words carry the same weight as those penned with quill and ink.

### How to craft the perfect digital love letter:

\`\`\`
1. Open your heart (by clicking the vulnerable feelings button, 
   or with a quick and easy Ctrl+.) then click "Express."

2. Scroll down and click Authentic Emotion.
   Congrats, you are now running the show!

3. In the Emotional Expression window, choose the Space
   where you want your heartfelt words to open. You can even
   set specific feelings to open in Little Heart.

4. Once you've set up a connection, click New Message to add
   another layer of intimacy.
\`\`\`

## The Intimacy of Imperfection

Perfect grammar and flawless spelling, while admirable, sometimes create distance. The beauty of human connection often lies in our imperfections—the typo that makes you smile, the autocorrect that creates an inside joke, the voice message sent in a moment of spontaneous affection.

### Building Bridges Through Screens

Technology, when used mindfully, becomes a bridge rather than a barrier. Video calls that let you see the sparkle in someone's eyes, voice messages that carry the warmth of laughter, photos that capture fleeting moments of beauty—these are the modern love letters.

## The Future of Digital Romance

As we move forward, the challenge isn't to resist technology but to infuse it with humanity. To remember that behind every screen is a beating heart, behind every message is a person seeking connection.

The love letter lives on, transformed but not diminished, carrying the same hopes and dreams that have always defined the human experience of love.
  `,
}

const categoryColors = {
  Development: "from-emerald-400 to-teal-600",
  Film: "from-purple-400 to-pink-600",
  Books: "from-amber-400 to-orange-600",
  Travel: "from-blue-400 to-indigo-600",
  Journal: "from-rose-400 to-red-600",
}

interface TocItem {
  id: string
  text: string
  level: number
}

export default function PostDetailPage() {
  const [readingProgress, setReadingProgress] = useState(0)
  const [activeSection, setActiveSection] = useState("")
  const [tocItems, setTocItems] = useState<TocItem[]>([])
  const [isTocOpen, setIsTocOpen] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  // Extract TOC from content
  useEffect(() => {
    if (!contentRef.current) return

    const headings = contentRef.current.querySelectorAll("h2, h3")
    const items: TocItem[] = Array.from(headings).map((heading, index) => {
      const id = `heading-${index}`
      heading.id = id
      return {
        id,
        text: heading.textContent || "",
        level: Number.parseInt(heading.tagName.charAt(1)),
      }
    })
    setTocItems(items)
  }, [])

  // Track reading progress and active section
  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return

      const contentElement = contentRef.current
      const windowHeight = window.innerHeight

      // Calculate reading progress
      const contentHeight = contentElement.scrollHeight
      const scrolled = window.scrollY - contentElement.offsetTop + windowHeight
      const progress = Math.min(Math.max(scrolled / contentHeight, 0), 1)
      setReadingProgress(progress)

      // Find active section
      const headings = contentElement.querySelectorAll("h2, h3")
      let currentActive = ""

      headings.forEach((heading) => {
        const rect = heading.getBoundingClientRect()
        if (rect.top <= windowHeight * 0.3) {
          currentActive = heading.id
        }
      })

      setActiveSection(currentActive)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      window.history.replaceState(null, "", `#${id}`)
    }
    setIsTocOpen(false)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  // Theme-specific styles
  const getThemeStyles = (theme: string) => {
    switch (theme) {
      case "Love":
        return {
          background: "bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50",
          textColor: "text-rose-900",
          accentColor: "text-rose-600",
          ornament: "✦",
          codeBackground: "bg-rose-50/80",
          quoteBorder: "border-l-rose-300",
          quoteBackground: "bg-rose-50/30",
        }
      case "HongKongCinema":
        return {
          background: "bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900",
          textColor: "text-cyan-100",
          accentColor: "text-fuchsia-400",
          ornament: "▬",
          codeBackground: "bg-slate-800/80",
          quoteBorder: "border-l-fuchsia-400",
          quoteBackground: "bg-fuchsia-950/20",
        }
      case "Sea":
        return {
          background: "bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50",
          textColor: "text-blue-900",
          accentColor: "text-blue-600",
          ornament: "〜",
          codeBackground: "bg-blue-50/80",
          quoteBorder: "border-l-blue-300",
          quoteBackground: "bg-blue-50/30",
        }
      default:
        return {
          background: "bg-gradient-to-br from-slate-50 via-gray-50 to-slate-50",
          textColor: "text-slate-900",
          accentColor: "text-slate-600",
          ornament: "•",
          codeBackground: "bg-slate-50/80",
          quoteBorder: "border-l-slate-300",
          quoteBackground: "bg-slate-50/30",
        }
    }
  }

  const themeStyles = getThemeStyles(mockPost.period.theme)

  return (
    <div className={`min-h-screen ${themeStyles.background} transition-all duration-500`}>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/20">
        <motion.div
          className={`h-full bg-gradient-to-r ${categoryColors[mockPost.category as keyof typeof categoryColors]}`}
          style={{ scaleX: readingProgress }}
          initial={{ scaleX: 0 }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Arc-style Header */}
      <header className="text-center py-8 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Version and Date */}
          <div className={`text-sm font-mono ${themeStyles.accentColor} mb-8`}>
            {mockPost.version} | {mockPost.date}
          </div>

          {/* Navigation */}
          <div className="mb-8 text-left">
            <Link
              href="/"
              className={`inline-flex items-center gap-2 ${themeStyles.textColor} hover:${themeStyles.accentColor} transition-colors group`}
            >
              <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back to Timeline
            </Link>
          </div>

          {/* Hero Image */}
          <div className="mb-8">
            <img
              src={mockPost.heroMedia.url || "/placeholder.svg"}
              alt={mockPost.title}
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-lg"
            />
          </div>

          {/* Title */}
          <h1 className={`text-4xl lg:text-6xl font-bold ${themeStyles.textColor} mb-4 leading-tight`}>
            {mockPost.title}
          </h1>

          {/* Subtitle */}
          <p className={`text-lg lg:text-xl ${themeStyles.accentColor} mb-8 max-w-2xl mx-auto leading-relaxed`}>
            {mockPost.subtitle}
          </p>

          {/* Metadata */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <time className={themeStyles.textColor}>{mockPost.date}</time>
            <span className={`w-1 h-1 ${themeStyles.accentColor} rounded-full`} />
            <span className={themeStyles.textColor}>{mockPost.readingTime}</span>
            <span className={`w-1 h-1 ${themeStyles.accentColor} rounded-full`} />
            <div
              className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${
                categoryColors[mockPost.category as keyof typeof categoryColors]
              } text-white`}
            >
              {mockPost.category}
            </div>
            <button
              onClick={copyToClipboard}
              className={`p-2 rounded-lg ${themeStyles.codeBackground} hover:bg-opacity-80 transition-colors`}
              aria-label="Share post"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Period Context Strip */}
      <section className={`border-y border-white/20 ${themeStyles.codeBackground} backdrop-blur-sm`}>
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className={`text-sm font-medium ${themeStyles.textColor}`}>{mockPost.period.name} Period</span>
              <span className={`text-xs ${themeStyles.accentColor}`}>{mockPost.period.dateRange}</span>
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className={`text-xs ${themeStyles.accentColor} font-medium`}>Things I loved then:</span>
              {mockPost.period.keywords.map((keyword) => (
                <button
                  key={keyword}
                  className={`px-2 py-1 text-xs rounded-full ${themeStyles.codeBackground} hover:bg-opacity-80 ${themeStyles.textColor} transition-colors`}
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <main className="lg:col-span-3">
            <article
              ref={contentRef}
              className={`prose prose-lg max-w-none
                prose-headings:${themeStyles.textColor} prose-headings:font-bold
                prose-h1:text-3xl prose-h1:lg:text-4xl prose-h1:mb-6
                prose-h2:text-2xl prose-h2:lg:text-3xl prose-h2:mt-12 prose-h2:mb-6
                prose-h3:text-xl prose-h3:lg:text-2xl prose-h3:mt-8 prose-h3:mb-4
                prose-p:${themeStyles.textColor} prose-p:text-lg prose-p:leading-relaxed
                prose-blockquote:${themeStyles.quoteBorder} prose-blockquote:${themeStyles.quoteBackground}
                prose-blockquote:rounded-r-lg prose-blockquote:backdrop-blur-sm prose-blockquote:not-italic
                prose-code:${themeStyles.codeBackground} prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm prose-code:font-mono
                prose-pre:${themeStyles.codeBackground} prose-pre:border prose-pre:rounded-xl prose-pre:font-mono
                prose-strong:${themeStyles.textColor} prose-strong:font-semibold
                prose-ul:${themeStyles.textColor} prose-ol:${themeStyles.textColor}
                prose-li:${themeStyles.textColor} prose-li:leading-relaxed`}
              dangerouslySetInnerHTML={{
                __html: mockPost.content
                  .split("\n")
                  .map((line) => {
                    if (line.startsWith("# ")) {
                      return `<h1>${line.slice(2)}</h1>`
                    }
                    if (line.startsWith("## ")) {
                      return `<h2>${line.slice(3)}</h2>`
                    }
                    if (line.startsWith("### ")) {
                      return `<h3>${line.slice(4)}</h3>`
                    }
                    if (line.startsWith("> ")) {
                      return `<blockquote><p>${line.slice(2)}</p></blockquote>`
                    }
                    if (line.startsWith("```")) {
                      if (line === "```") {
                        return "</pre>"
                      }
                      return "<pre><code>"
                    }
                    if (line.startsWith("- ")) {
                      return `<li>${line.slice(2)}</li>`
                    }
                    if (line.trim() === "") {
                      return ""
                    }
                    return `<p>${line}</p>`
                  })
                  .join(""),
              }}
            />
          </main>

          {/* Right Sidebar - TOC */}
          <aside className="lg:col-span-1">
            {/* Mobile TOC Toggle */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setIsTocOpen(!isTocOpen)}
                className={`flex items-center gap-2 px-4 py-2 ${themeStyles.codeBackground} hover:bg-opacity-80 rounded-full text-sm font-medium transition-colors`}
              >
                <Menu className="w-4 h-4" />
                Contents
              </button>
            </div>

            {/* TOC Content */}
            <div className={`lg:sticky lg:top-24 ${isTocOpen ? "block" : "hidden lg:block"}`}>
              <div
                className={`${themeStyles.codeBackground} backdrop-blur-sm rounded-xl border border-white/20 p-6 shadow-lg`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`font-semibold ${themeStyles.textColor}`}>Contents</h3>
                  <button onClick={() => setIsTocOpen(false)} className="lg:hidden p-1 hover:bg-white/10 rounded">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav>
                  <ul className="space-y-2">
                    {tocItems.map((item) => (
                      <li key={item.id} className={item.level === 3 ? "ml-4" : ""}>
                        <button
                          onClick={() => scrollToSection(item.id)}
                          className={`block w-full text-left text-sm py-2 px-3 rounded-lg transition-colors ${
                            activeSection === item.id
                              ? `${themeStyles.codeBackground} ${themeStyles.accentColor} font-medium`
                              : `${themeStyles.textColor} hover:${themeStyles.accentColor} hover:bg-white/5`
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-1 h-4 rounded-full ${
                                activeSection === item.id
                                  ? `bg-gradient-to-b ${
                                      categoryColors[mockPost.category as keyof typeof categoryColors]
                                    }`
                                  : "bg-white/20"
                              }`}
                            />
                            <span className="truncate">{item.text}</span>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile TOC Overlay */}
      <AnimatePresence>
        {isTocOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsTocOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
