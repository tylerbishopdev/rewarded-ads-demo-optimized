"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Download, Play, Wand2, ImageIcon, Sparkles, Lock, X, Layers } from "lucide-react"

export function DownloadsAd() {
  const [adWatched, setAdWatched] = useState(false)
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [downloadStarted, setDownloadStarted] = useState(false)
  const [activeFeature, setActiveFeature] = useState<string | null>(null)
  const [showFeatureModal, setShowFeatureModal] = useState(false)
  const [featureAdProgress, setFeatureAdProgress] = useState(0)
  const [isWatchingFeatureAd, setIsWatchingFeatureAd] = useState(false)
  const [unlockedFeatures, setUnlockedFeatures] = useState<string[]>([])
  const [imageFilter, setImageFilter] = useState<string>("original")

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
          return prev + 5
        })
      }, 300)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adProgress])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isWatchingFeatureAd && featureAdProgress < 100) {
      interval = setInterval(() => {
        setFeatureAdProgress((prev) => {
          if (prev >= 100) {
            setIsWatchingFeatureAd(false)
            if (activeFeature) {
              setUnlockedFeatures([...unlockedFeatures, activeFeature])
              applyFeatureEffect(activeFeature)
            }
            return 100
          }
          return prev + 6.67
        })
      }, 250)
    }
    return () => clearInterval(interval)
  }, [isWatchingFeatureAd, featureAdProgress, activeFeature])

  const startAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)
  }

  const startDownload = () => {
    setDownloadStarted(true)
    // Simulate download completion after 3 seconds
    setTimeout(() => setDownloadStarted(false), 3000)
  }

  const tryFeature = (feature: string) => {
    if (unlockedFeatures.includes(feature)) {
      applyFeatureEffect(feature)
      return
    }
    setActiveFeature(feature)
    setShowFeatureModal(true)
  }

  const startFeatureAd = () => {
    setIsWatchingFeatureAd(true)
    setFeatureAdProgress(0)
  }

  const applyFeatureEffect = (feature: string) => {
    switch (feature) {
      case "AI Background Remove":
        setImageFilter("no-bg")
        break
      case "Smart Enhance":
        setImageFilter("enhanced")
        break
      case "AI Style Transfer":
        setImageFilter("artistic")
        break
      default:
        setImageFilter("original")
    }
  }

  const closeModal = () => {
    setShowFeatureModal(false)
    setIsWatchingFeatureAd(false)
    setFeatureAdProgress(0)
    setActiveFeature(null)
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-green-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 overflow-y-auto p-4 md:p-6">
      <Card className="w-full max-w-3xl mx-auto border-none shadow-xl">
        <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          AI PhotoEditor Pro - Free Download
        </CardTitle>
        <CardDescription>
          Try our AI-powered photo editing tools - Watch a short ad to unlock full access
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Demo Image Area */}
        <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            {imageFilter === "original" && (
              <div className="text-center">
                <div className="text-6xl mb-2">🌄</div>
                <p className="text-sm text-muted-foreground">Original Image</p>
                <p className="text-xs text-muted-foreground mt-1">Click features below to edit</p>
              </div>
            )}
            {imageFilter === "no-bg" && (
              <div className="text-center">
                <div className="text-6xl mb-2">👤</div>
                <p className="text-sm font-medium">Background Removed</p>
                <p className="text-xs text-muted-foreground mt-1">Transparent background applied</p>
              </div>
            )}
            {imageFilter === "enhanced" && (
              <div className="text-center">
                <div className="text-6xl mb-2">✨</div>
                <p className="text-sm font-medium">Enhanced Image</p>
                <p className="text-xs text-muted-foreground mt-1">AI enhanced: sharper & brighter</p>
              </div>
            )}
            {imageFilter === "artistic" && (
              <div className="text-center">
                <div className="text-6xl mb-2">🎨</div>
                <p className="text-sm font-medium">Artistic Style Applied</p>
                <p className="text-xs text-muted-foreground mt-1">Van Gogh style transfer</p>
              </div>
            )}
          </div>
          {imageFilter !== "original" && (
            <Button
              variant="secondary"
              size="sm"
              className="absolute top-2 right-2"
              onClick={() => setImageFilter("original")}
            >
              Reset
            </Button>
          )}
        </div>

        <div className="bg-muted p-4 rounded-lg">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            AI PhotoEditor Pro v3.0 - Try Features Below
          </h3>

          {/* Feature Demo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <div className="relative">
              <Button
                variant={unlockedFeatures.includes("AI Background Remove") ? "default" : "outline"}
                className="w-full h-20 flex flex-col gap-1"
                onClick={() => tryFeature("AI Background Remove")}
              >
                {!unlockedFeatures.includes("AI Background Remove") &&
                  <Lock className="h-3 w-3 absolute top-1 right-1 text-muted-foreground" />}
                <Layers className="h-5 w-5" />
                <span className="text-xs">AI Background Remove</span>
              </Button>
            </div>

            <div className="relative">
              <Button
                variant={unlockedFeatures.includes("Smart Enhance") ? "default" : "outline"}
                className="w-full h-20 flex flex-col gap-1"
                onClick={() => tryFeature("Smart Enhance")}
              >
                {!unlockedFeatures.includes("Smart Enhance") &&
                  <Lock className="h-3 w-3 absolute top-1 right-1 text-muted-foreground" />}
                <Sparkles className="h-5 w-5" />
                <span className="text-xs">Smart Enhance</span>
              </Button>
            </div>

            <div className="relative">
              <Button
                variant={unlockedFeatures.includes("AI Style Transfer") ? "default" : "outline"}
                className="w-full h-20 flex flex-col gap-1"
                onClick={() => tryFeature("AI Style Transfer")}
              >
                {!unlockedFeatures.includes("AI Style Transfer") &&
                  <Lock className="h-3 w-3 absolute top-1 right-1 text-muted-foreground" />}
                <ImageIcon className="h-5 w-5" />
                <span className="text-xs">AI Style Transfer</span>
              </Button>
            </div>
          </div>


          <div className="text-sm space-y-1">
            <div>
              <span className="font-medium">✨ AI Features:</span> Background removal, smart enhance, style transfer
            </div>
            <div>
              <span className="font-medium">📁 File size:</span> 127 MB
            </div>
            <div>
              <span className="font-medium">💾 Formats:</span> JPG, PNG, RAW, PSD support
            </div>
          </div>
        </div>



        {isWatchingAd && (
          <div className="space-y-3">
            <div className="bg-primary text-primary-foreground p-6 rounded-lg text-center">
              <div className="text-lg font-bold mb-2">CloudHost Pro</div>
              <div className="text-sm">Get 50% off your first year of premium hosting!</div>
              <div className="text-xs mt-2 opacity-75">Advertisement</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Ad Progress</span>
                <span>{Math.round(adProgress)}%</span>
              </div>
              <Progress value={adProgress} className="w-full" />
            </div>
          </div>
        )}

        {adWatched && (
          <div className="space-y-3">
            <div className="bg-secondary border p-3 rounded-lg">
              <p className="text-secondary-foreground text-sm font-medium">
                ✓ Ad completed! All AI features unlocked. Download now available.
              </p>
            </div>
            <Button onClick={startDownload} className="w-full" disabled={downloadStarted}>
              <Download className="h-4 w-4 mr-2" />
              {downloadStarted ? "Downloading..." : "Download AI PhotoEditor Pro (Full Version)"}
            </Button>
          </div>
        )}
      </CardContent>
      </Card>

      {/* Feature Unlock Modal */}
      {showFeatureModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">{activeFeature}</CardTitle>
              <Button variant="ghost" size="sm" onClick={closeModal}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isWatchingFeatureAd && featureAdProgress === 0 && (
                <div className="text-center space-y-4">
                  <div className="text-5xl">
                    {activeFeature === "AI Background Remove" && "🎭"}
                    {activeFeature === "Smart Enhance" && "✨"}
                    {activeFeature === "AI Style Transfer" && "🎨"}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Watch a quick ad to unlock this AI feature and try it on your image
                  </p>
                  <Button onClick={startFeatureAd} className="w-full">
                    <Play className="h-4 w-4 mr-2" />
                    Watch Ad to Unlock Feature (15s)
                  </Button>
                </div>
              )}

              {isWatchingFeatureAd && (
                <div className="space-y-4">
                  <div className="aspect-video bg-primary rounded-lg flex items-center justify-center text-primary-foreground relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                    <div className="text-center relative z-10">
                      <div className="text-4xl mb-2">📱</div>
                      <h3 className="text-xl font-bold mb-2">MobileFirst Bank</h3>
                      <p className="text-sm opacity-90">Banking reimagined</p>
                      <p className="text-xs opacity-75 mt-1">Open account in 2 minutes</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Ad Progress</span>
                      <span>{Math.round(featureAdProgress)}%</span>
                    </div>
                    <Progress value={featureAdProgress} className="w-full" />
                    {featureAdProgress < 100 && (
                      <p className="text-center text-sm text-muted-foreground">
                        Please wait {Math.ceil((100 - featureAdProgress) / 6.67)} seconds...
                      </p>
                    )}
                  </div>
                </div>
              )}

              {featureAdProgress >= 100 && (
                <div className="text-center space-y-4">
                  <div className="text-5xl">🎉</div>
                  <p className="font-medium">Feature Unlocked!</p>
                  <p className="text-sm text-muted-foreground">
                    {activeFeature} has been applied to your image
                  </p>
                  <Button onClick={closeModal} className="w-full">
                    Continue Editing
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
