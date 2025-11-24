"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Ticket, Play, Copy, Check, Eye, X } from "lucide-react"

export function CouponRevealAd() {
  const [adWatched, setAdWatched] = useState(false)
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [couponCode] = useState("SAVE30NOW")
  const [copied, setCopied] = useState(false)
  const [showAdModal, setShowAdModal] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isWatchingAd && adProgress < 100) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setIsWatchingAd(false)
            setAdWatched(true)
            return 100
          }
          return prev + 6.67
        })
      }, 250)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adProgress])

  const startAd = () => {
    setShowAdModal(true)
    setIsWatchingAd(true)
    setAdProgress(0)
  }

  const handleAdComplete = () => {
    setIsWatchingAd(false)
    setAdWatched(true)
    setShowAdModal(false)
  }

  const handleSkipAd = () => {
    setIsWatchingAd(false)
    setAdProgress(0)
    setShowAdModal(false)
  }

  const resetDemo = () => {
    setAdWatched(false)
    setIsWatchingAd(false)
    setAdProgress(0)
    setShowAdModal(false)
    setCopied(false)
  }

  const copyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(couponCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy coupon code")
    }
  }

  return (
    <>
      <Card className="w-full h-full border-none rounded-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ticket className="h-5 w-5" />
            Mystery Coupon Reveal
          </CardTitle>
          <CardDescription>Reveal your exclusive coupon code - Watch ad to unlock savings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center p-6 border-2 border-dashed border-border rounded-lg bg-background">
            {!adWatched ? (
              <div className="space-y-4">
                <div className="text-6xl">🎁</div>
                <h3 className="text-xl font-semibold">Mystery Coupon</h3>
                <p className="text-muted-foreground">Your exclusive discount code is hidden here!</p>
                <Badge variant="secondary" className="text-sm">Up to 30% OFF</Badge>

                {/* Blurred Coupon Code Preview */}
                <div
                  onClick={startAd}
                  className="bg-muted/50 p-6 rounded-lg border-2 border-dashed border-primary/20 my-4 cursor-pointer hover:bg-muted/70 transition-colors group"
                >
                  <div className="relative">
                    <div
                      className="text-3xl font-mono font-bold tracking-widest text-muted-foreground/60"
                      style={{ filter: 'blur(8px)' }}
                    >
                      SAVE30NOW
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-background/90 p-3 rounded-lg border border-border group-hover:bg-primary/10 transition-colors">
                        <Play className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 group-hover:text-primary transition-colors">Click to watch ad and reveal code</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-4xl animate-bounce">🎉</div>
                <h3 className="text-xl font-semibold text-primary">Coupon Revealed!</h3>
                <div className="bg-secondary border-2 border-primary p-6 rounded-lg">
                  <div className="text-3xl font-mono font-bold text-primary mb-2 tracking-wide">
                    {couponCode}
                  </div>
                  <Badge className="bg-primary text-primary-foreground">30% OFF Your Next Order</Badge>
                </div>
                <Button onClick={copyCoupon} variant="outline" className="w-full gap-2">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Coupon Code
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>

          {adWatched && (
            <div className="bg-muted/50 p-4 rounded-lg border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">
                    <strong>Valid until:</strong> December 31, 2024
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Min order:</strong> $50 • Use at checkout
                  </p>
                </div>
                <Button onClick={resetDemo} variant="outline" size="sm">
                  Reset Demo
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Video-style Ad Modal */}
      {showAdModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Advertisement</CardTitle>
              <Button variant="ghost" size="sm" onClick={handleSkipAd}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Video-style Ad */}
              <div className="aspect-video bg-gradient-to-br from-emerald-400 to-teal-600 rounded-lg flex items-center justify-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10 animate-pulse"></div>
                <div className="text-center relative z-10 p-6">
                  <div className="text-6xl mb-4">👗</div>
                  <h3 className="text-3xl font-bold mb-3">FashionHub</h3>
                  <p className="text-xl mb-2">Summer Sale - Up to 70% OFF</p>
                  <p className="text-sm opacity-90">Shop Now - Limited Time</p>
                  <div className="mt-4 flex items-center justify-center gap-2">
                    <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>

                {/* Video UI Elements */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
                  <div className="flex items-center gap-3 text-white text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span>LIVE</span>
                    <span className="ml-auto">0:{Math.floor((100 - adProgress) * 0.15).toString().padStart(2, '0')}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Revealing coupon...</span>
                  <span>{Math.round(adProgress)}%</span>
                </div>
                <Progress value={adProgress} className="h-2" />
              </div>

              {adProgress >= 100 && (
                <Button onClick={handleAdComplete} className="w-full gap-2" size="lg">
                  <Ticket className="h-4 w-4" />
                  Claim Your Coupon
                </Button>
              )}

              {adProgress < 100 && (
                <p className="text-center text-sm text-muted-foreground">
                  Please wait {Math.ceil((100 - adProgress) / 6.67)} seconds...
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
