"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, SkipForward, Clock } from "lucide-react"

export function ViewingTimeAd() {
  const [adWatched, setAdWatched] = useState(false)
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [watchTime, setWatchTime] = useState(0)
  const [maxWatchTime] = useState(300) // 5 minutes in seconds
  const [earnedTime, setEarnedTime] = useState(0)
  const [showAdPopup, setShowAdPopup] = useState(false)
  const [initialViewTime, setInitialViewTime] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isWatchingAd && adProgress < 100) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            handleAdComplete()
            return 100
          }
          return prev + 5.26
        })
      }, 350)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adProgress])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && watchTime < maxWatchTime && earnedTime > 0) {
      interval = setInterval(() => {
        setWatchTime((prev) => prev + 1)
        setEarnedTime((prev) => Math.max(0, prev - 1))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, watchTime, maxWatchTime, earnedTime])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && !adWatched && earnedTime === 0) {
      interval = setInterval(() => {
        setInitialViewTime((prev) => {
          const newTime = prev + 1
          if (newTime >= 5 && !showAdPopup) {
            setShowAdPopup(true)
            setIsPlaying(false) // Pause the video
          }
          return newTime
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, adWatched, earnedTime, showAdPopup])

  const startAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)
    setShowAdPopup(false)
  }

  const handleAdComplete = () => {
    setIsWatchingAd(false)
    setAdWatched(true)
    setEarnedTime(1800) // 30 minutes earned
    setIsPlaying(true) // Resume playing after ad
    setShowAdPopup(false)
  }

  const togglePlay = () => {
    if (earnedTime > 0 || adWatched || (!adWatched && earnedTime === 0 && !showAdPopup)) {
      setIsPlaying(!isPlaying)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const resetDemo = () => {
    setIsPlaying(false)
    setWatchTime(0)
    setEarnedTime(0)
    setAdWatched(false)
    setAdProgress(0)
    setShowAdPopup(false)
    setInitialViewTime(0)
  }

  return (
    <Card className="w-full h-full border-none rounded-none relative overflow-y-auto bg-gradient-to-b from-gray-900 to-black text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="h-5 w-5" />
          StreamFlix Premium
        </CardTitle>
        <CardDescription>Watch premium content - Earn viewing time by watching ads</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-primary text-primary-foreground rounded-lg overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center relative">
            {!isPlaying ? (
              <div className="text-center">
                <div className="text-6xl mb-4">🎬</div>
                <h3 className="text-xl font-bold mb-2">The Space Chronicles</h3>
                <p className="text-sm opacity-75">Epic sci-fi adventure series</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-4xl mb-4">▶️</div>
                <p className="text-lg">Now Playing...</p>
                <p className="text-sm opacity-75">Episode 1: The Discovery</p>
                {!adWatched && earnedTime === 0 && (
                  <p className="text-xs mt-2 opacity-50">Free preview: {initialViewTime}s</p>
                )}
              </div>
            )}
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button size="sm" onClick={togglePlay} disabled={showAdPopup}>
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <Button size="sm" variant="outline" disabled>
                  <SkipForward className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatTime(watchTime)}
                </div>
                <Badge variant={earnedTime > 0 ? "default" : "destructive"}>
                  {earnedTime > 0 ? `${formatTime(earnedTime)} remaining` : "Free preview"}
                </Badge>
              </div>
            </div>

            <Progress value={(watchTime / maxWatchTime) * 100} className="w-full" />
          </div>
        </div>

        {(showAdPopup || isWatchingAd) && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-10">
            <div className="bg-white rounded-lg max-w-lg mx-4 overflow-hidden">
              {!isWatchingAd ? (
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold mb-2">Continue Watching?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Your free preview has ended. Watch a quick ad to continue watching this episode.
                  </p>
                  <div className="space-y-2">
                    <Button onClick={startAd} className="w-full">
                      <Play className="h-4 w-4 mr-2" />
                      Watch Ad to Continue (19s)
                    </Button>
                    <Button
                      onClick={() => {
                        setShowAdPopup(false)
                        setIsPlaying(false)
                      }}
                      variant="outline"
                      className="w-full"
                    >
                      Maybe Later
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="w-full">
                  <div className="bg-primary text-primary-foreground p-6">
                    <div className="aspect-video bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center rounded mb-4">
                      <div className="text-center">
                        <div className="text-6xl mb-2">📺</div>
                        <p className="text-xl font-bold">Demo Advertisement</p>
                        <p className="text-sm opacity-75">Your show will resume shortly</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Ad Progress</span>
                        <span>{Math.round(adProgress)}%</span>
                      </div>
                      <Progress value={adProgress} className="w-full bg-white/20" />
                      <p className="text-xs text-center opacity-75 mt-2">
                        {adProgress < 100
                          ? `Please wait ${Math.ceil((100 - adProgress) / 5.26)} seconds...`
                          : 'Ad complete! Resuming video...'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}


        {adWatched && earnedTime > 0 && (
          <div className="space-y-3">
            <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
              <p className="text-green-800 text-sm font-medium">
                ✓ Ad completed! You earned 30 minutes of premium viewing time.
              </p>
            </div>
            <Button onClick={resetDemo} variant="outline" className="w-full bg-transparent">
              Reset Demo
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
