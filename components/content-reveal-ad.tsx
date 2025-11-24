"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Lock, Unlock, Play, X } from "lucide-react"

export function ContentRevealAd() {
  const [showAd, setShowAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [contentUnlocked, setContentUnlocked] = useState(false)
  const [adCompleted, setAdCompleted] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (showAd && !adCompleted) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setAdCompleted(true)
            return 100
          }
          return prev + 5 // 20 seconds total (100/5 = 20)
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [showAd, adCompleted])

  const handleWatchAd = () => {
    setShowAd(true)
    setAdProgress(0)
    setAdCompleted(false)
  }

  const handleClaimReward = () => {
    setContentUnlocked(true)
    setShowAd(false)
    setAdProgress(0)
    setAdCompleted(false)
  }

  const handleSkipAd = () => {
    setShowAd(false)
    setAdProgress(0)
    setAdCompleted(false)
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:to-gray-800 overflow-y-auto p-4 md:p-6">
      <Card className="w-full max-w-3xl mx-auto border-none shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {contentUnlocked ? <Unlock className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
            "10 Secret Productivity Hacks That Will Change Your Life"
          </CardTitle>
          <CardDescription>Premium article • 5 min read</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="prose prose-sm">
            <p>
              In today's fast-paced world, productivity is more important than ever. While everyone knows the basics
              like making to-do lists and time blocking...
            </p>
            {!contentUnlocked && (
              <div className="bg-muted/50 p-6 rounded-lg border-2 border-dashed border-border text-center">
                <Lock className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">
                  The rest of this premium content is locked. Watch a short ad to continue reading.
                </p>
                <Button onClick={handleWatchAd} className="gap-2">
                  <Play className="h-4 w-4" />
                  Unlock Full Article (20s ad)
                </Button>
              </div>
            )}
            {contentUnlocked && (
              <div className="space-y-4">
                <p>
                  <strong>1. The 2-Minute Rule:</strong> If something takes less than 2 minutes, do it immediately
                  rather than adding it to your to-do list.
                </p>
                <p>
                  <strong>2. Batch Similar Tasks:</strong> Group similar activities together to minimize context
                  switching and maximize focus.
                </p>
                <p>
                  <strong>3. Use the Pomodoro Technique:</strong> Work in 25-minute focused bursts followed by 5-minute
                  breaks.
                </p>
                <p className="text-primary font-medium">✨ Content unlocked! Thanks for watching the ad.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {showAd && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Advertisement</CardTitle>
              <Button variant="ghost" size="sm" onClick={handleSkipAd}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                <div className="text-center">
                  <div className="text-4xl mb-2">📱</div>
                  <h3 className="text-xl font-bold mb-2">TaskMaster Pro</h3>
                  <p className="text-sm opacity-90">Boost productivity by 300%</p>
                  <p className="text-xs opacity-75 mt-2">Download now on App Store</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Ad Progress</span>
                  <span>{Math.round(adProgress)}%</span>
                </div>
                <Progress value={adProgress} className="h-2" />
              </div>
              {adCompleted ? (
                <Button onClick={handleClaimReward} className="w-full">
                  Claim Reward & Continue Reading
                </Button>
              ) : (
                <p className="text-center text-sm text-muted-foreground">
                  Please wait {Math.ceil((100 - adProgress) / 5)} seconds...
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
