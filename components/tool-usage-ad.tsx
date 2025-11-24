"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot, Play, Send, User, Sparkles, X } from "lucide-react"

export function ToolUsageAd() {
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [credits, setCredits] = useState(0)
  const [showAdModal, setShowAdModal] = useState(false)
  const [userInput, setUserInput] = useState("")
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant", content: string }>>([
    {
      role: "assistant",
      content: "Hello! I'm a Tax assistant. Ask me anything - I can help with basic tax filing questions for multiple filing statuses."
    }
  ])
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isWatchingAd && adProgress < 100) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setIsWatchingAd(false)
            setCredits(5)
            setShowAdModal(false)
            return 100
          }
          return prev + 6.25
        })
      }, 250)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adProgress])

  const startAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)
  }

  const handleSubmit = () => {
    if (credits <= 0) {
      setShowAdModal(true)
      return
    }

    if (userInput.trim()) {
      // Add user message
      setMessages(prev => [...prev, { role: "user", content: userInput }])

      // Simulate AI response
      setTimeout(() => {
        const responses = [
          "That's an interesting question! Based on my analysis...",
          "I can help you with that. Here's what I found...",
          "Great question! Let me explain...",
          "Here's a comprehensive answer to your query..."
        ]
        setMessages(prev => [...prev, {
          role: "assistant",
          content: responses[Math.floor(Math.random() * responses.length)] + " [This is a demo response. In a real app, this would be an actual AI response.]"
        }])
      }, 1000)

      setUserInput("")
      setCredits(prev => prev - 1)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div className="w-full h-full bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 overflow-y-auto p-4 md:p-6">
      <Card className="w-full max-w-3xl mx-auto border-none shadow-xl overflow-hidden">
        <CardHeader >
          <CardTitle className="flex items-center mx-auto gap-2">
            <Bot className="h-8 w-8" />
            <span className="text-2xl">TaxGP-"Free"</span>
          </CardTitle>
          <CardDescription className="text-center pt-2 font-mono">
            AI-powered tax advice assistant
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 flex flex-col h-[500px]">
          {/* Credits Display */}
          <div className="flex items-center justify-between p-3 border-b bg-muted/50">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Message Credits</span>
            </div>
            <Badge variant={credits <= 0 ? "destructive" : credits <= 2 ? "secondary" : "default"}>
              {credits} {credits === 1 ? "credit" : "credits"} remaining
            </Badge>
          </div>

          {/* Chat Messages Area */}
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4 text-primary-foreground" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                      }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  {message.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t p-4 bg-background">
            <div className="flex gap-2">
              <Input
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={credits > 0 ? "Type your message..." : "Watch an ad to continue chatting"}
                className="flex-1"
                disabled={credits <= 0}
              />
              <Button
                onClick={credits > 0 ? handleSubmit : () => setShowAdModal(true)}
                disabled={credits > 0 && !userInput.trim()}
                className={credits <= 0 ? "min-w-[180px]" : ""}
              >
                {credits > 0 ? (
                  <>
                    <Send className="h-4 w-4" />
                    <span className="ml-2 hidden sm:inline">Send</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Watch Ad for Credits
                  </>
                )}
              </Button>
            </div>
            {credits <= 0 && (
              <p className="text-xs text-muted-foreground mt-2 text-center">
                You've used your free messages! Watch a 16-second ad to get 5 more.
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Ad Modal */}
      {showAdModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Get More Credits</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAdModal(false)}
                disabled={isWatchingAd}
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isWatchingAd && adProgress === 0 ? (
                <div className="text-center space-y-4">
                  <div className="text-5xl">💬</div>
                  <h3 className="font-medium">Continue Your Conversation</h3>
                  <p className="text-sm text-muted-foreground">
                    Watch a quick ad to get 5 more message credits and continue chatting with AI
                  </p>
                  <Button onClick={startAd} className="w-full" size="lg">
                    <Play className="h-4 w-4 mr-2" />
                    Watch Ad for 5 Credits (16s)
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="aspect-video bg-primary rounded-lg flex items-center justify-center text-primary-foreground relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                    <div className="text-center relative z-10">
                      <div className="text-4xl mb-2">📚</div>
                      <h3 className="text-xl font-bold mb-2">Skillshare</h3>
                      <p className="text-sm opacity-90">Learn anything, anytime</p>
                      <p className="text-xs opacity-75 mt-1">2 months free trial</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Ad Progress</span>
                      <span>{Math.round(adProgress)}%</span>
                    </div>
                    <Progress value={adProgress} className="w-full" />
                    {adProgress < 100 && (
                      <p className="text-center text-sm text-muted-foreground">
                        Please wait {Math.ceil((100 - adProgress) / 6.25)} seconds...
                      </p>
                    )}
                  </div>
                  {adProgress >= 100 && (
                    <div className="text-center space-y-3">
                      <p className="font-medium">✓ Credits added!</p>
                      <p className="text-sm text-muted-foreground">You now have 5 message credits</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
