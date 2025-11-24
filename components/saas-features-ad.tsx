"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Crown, Play, X, Download, Zap } from "lucide-react"

export function SaasFeaturesAd() {
  const [showAd, setShowAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [adCompleted, setAdCompleted] = useState(false)
  const [premiumUnlocked, setPremiumUnlocked] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (showAd && !adCompleted) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setAdCompleted(true)
            return 100
          }
          return prev + 5.56 // 18 seconds total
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
    setPremiumUnlocked(true)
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
    <div className="w-full h-full bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:to-gray-800 overflow-y-auto p-6">
      <div className="grid md:grid-cols-2 gap-6 w-full">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              DesignStudio Pro
            </CardTitle>
            <CardDescription>Professional design templates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-xs font-medium">Basic Template</span>
              </div>
              <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center relative">
                {!premiumUnlocked && (
                  <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                    <Crown className="h-6 w-6" />
                  </div>
                )}
                <span className="text-xs font-medium">Premium Template</span>
              </div>
              <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-xs font-medium">Basic Template</span>
              </div>
              <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center relative">
                {!premiumUnlocked && (
                  <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                    <Crown className="h-6 w-6" />
                  </div>
                )}
                <span className="text-xs font-medium">Premium Template</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span>Premium Templates</span>
              <Badge variant={premiumUnlocked ? "default" : "secondary"}>
                {premiumUnlocked ? "Unlocked" : "Locked"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5" />
              Unlock Premium
            </CardTitle>
            <CardDescription>Get 24-hour access to premium features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm">50+ Premium Templates</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm">Advanced Export Options</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm">Priority Support</span>
              </div>
            </div>

            {premiumUnlocked ? (
              <div className="text-center space-y-2">
                <Badge className="gap-2">
                  <Crown className="h-3 w-3" />
                  Premium Active
                </Badge>
                <p className="text-sm text-muted-foreground">Expires in 23h 45m</p>
                <Button className="w-full gap-2">
                  <Download className="h-4 w-4" />
                  Download Premium Template
                </Button>
              </div>
            ) : (
              <Button onClick={handleWatchAd} className="w-full gap-2" size="lg">
                <Crown className="h-4 w-4" />
                Unlock Premium Features
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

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
              <div className="aspect-video bg-primary rounded-lg flex items-center justify-center text-primary-foreground relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                <div className="text-center relative z-10">
                  <div className="text-4xl mb-2">🚀</div>
                  <h3 className="text-xl font-bold mb-2">CloudHost Pro</h3>
                  <p className="text-sm opacity-90">Lightning-fast web hosting</p>
                  <p className="text-xs opacity-75 mt-1">Get 3 months free • 99.9% uptime</p>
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
                <Button onClick={handleClaimReward} className="w-full gap-2">
                  <Crown className="h-4 w-4" />
                  Unlock Premium Access
                </Button>
              ) : (
                <p className="text-center text-sm text-muted-foreground">
                  Please wait {Math.ceil((100 - adProgress) / 5.56)} seconds...
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
