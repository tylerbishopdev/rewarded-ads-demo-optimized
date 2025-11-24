"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Wifi, Play, WifiOff, Clock } from "lucide-react"

export function FreeWifiAd() {
  const [adWatched, setAdWatched] = useState(false)
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [isConnected, setIsConnected] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [wifiDuration] = useState(3600) // 1 hour in seconds

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isWatchingAd && adProgress < 100) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setIsWatchingAd(false)
            setAdWatched(true)
            setIsConnected(true)
            setTimeRemaining(wifiDuration)
            return 100
          }
          return prev + 6.25
        })
      }, 250)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adProgress])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isConnected && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsConnected(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isConnected, timeRemaining])

  const startAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const resetDemo = () => {
    setIsConnected(false)
    setTimeRemaining(0)
    setAdWatched(false)
    setAdProgress(0)
  }

  return (
    <div className="w-full h-full bg-gradient-to-b from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <Card className="w-full border-none shadow-lg">
        <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wifi className="h-5 w-5" />
          CafeConnect WiFi
        </CardTitle>
        <CardDescription>Free WiFi access - Watch ad to connect for 1 hour</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center p-6 border-2 border-dashed border-muted-foreground/30 rounded-lg">
          {!isConnected ? (
            <div className="space-y-3">
              <WifiOff className="h-12 w-12 mx-auto text-muted-foreground" />
              <h3 className="text-lg font-semibold">Not Connected</h3>
              <p className="text-muted-foreground">Connect to CafeConnect-Free for complimentary internet access</p>
              <Badge variant="secondary">High-Speed WiFi Available</Badge>
            </div>
          ) : (
            <div className="space-y-3">
              <Wifi className="h-12 w-12 mx-auto" />
              <h3 className="text-lg font-semibold">Connected!</h3>
              <p className="text-muted-foreground">You're connected to CafeConnect-Free</p>
              <div className="flex items-center justify-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="font-mono text-lg">{formatTime(timeRemaining)}</span>
                <span className="text-sm text-muted-foreground">remaining</span>
              </div>
              <Badge>High-Speed Connection Active</Badge>
            </div>
          )}
        </div>

        <div className="bg-muted p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Connection Details</h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Network:</span>
              <span className="font-mono">CafeConnect-Free</span>
            </div>
            <div className="flex justify-between">
              <span>Speed:</span>
              <span>{isConnected ? "50 Mbps" : "Not connected"}</span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <Badge variant={isConnected ? "default" : "secondary"} className="text-xs">
                {isConnected ? "Connected" : "Disconnected"}
              </Badge>
            </div>
          </div>
        </div>

        {!isConnected && !adWatched && !isWatchingAd && (
          <div className="space-y-3">
            <div className="bg-secondary border p-3 rounded-lg">
              <p className="text-secondary-foreground text-sm font-medium">
                📶 Watch a short ad to enjoy 1 hour of free high-speed WiFi!
              </p>
            </div>
            <Button onClick={startAd} className="w-full" size="lg">
              <Wifi className="h-4 w-4 mr-2" />
              Connect to Free WiFi
            </Button>
          </div>
        )}

        {isWatchingAd && (
          <div className="space-y-3">
            <div className="bg-primary text-primary-foreground p-6 rounded-lg text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-white/5 animate-pulse"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-2">🌐</div>
                <div className="text-lg font-bold mb-2">NetSpeed Pro</div>
                <div className="text-sm">1Gbps Fiber Internet - Only $39/mo</div>
                <div className="text-xs mt-2 opacity-90">No contracts • Free installation</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Connecting to WiFi...</span>
                <span>{Math.round(adProgress)}%</span>
              </div>
              <Progress value={adProgress} className="w-full" />
            </div>
          </div>
        )}

        {timeRemaining === 0 && adWatched && (
          <div className="space-y-3">
            <div className="bg-secondary border p-3 rounded-lg">
              <p className="text-secondary-foreground text-sm font-medium">
                ⏰ Your free WiFi session has expired. Watch another ad to reconnect!
              </p>
            </div>
            <Button onClick={resetDemo} variant="outline" className="w-full bg-transparent">
              Reset Demo
            </Button>
          </div>
        )}

        {isConnected && (
          <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
            <p className="text-green-800 text-sm">
              <strong>Enjoy your free WiFi!</strong> Connection will automatically disconnect when time expires.
            </p>
          </div>
        )}
      </CardContent>
      </Card>
    </div>
  )
}
