"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, MoreHorizontal } from "lucide-react"
import Image from "next/image"

export function StreamingAdBreakDemo() {
  const [isAdPlaying, setIsAdPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(20)
  const [canSkip, setCanSkip] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isAdPlaying && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsAdPlaying(false)
            return 20
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isAdPlaying, timeLeft])

  const startAd = () => {
    setIsAdPlaying(true)
    setTimeLeft(20)
    setCanSkip(false)
    // Allow skip after 5 seconds
    setTimeout(() => setCanSkip(true), 5000)
  }

  const skipAd = () => {
    setIsAdPlaying(false)
    setTimeLeft(20)
    setCanSkip(false)
  }

  const continueWatching = () => {
    setIsAdPlaying(false)
    setTimeLeft(20)
    setCanSkip(false)
  }

  const progressPercentage = ((20 - timeLeft) / 20) * 100

  return (
    <div className="w-full h-full bg-black">
      <div className="w-full h-full flex flex-col">
        {!isAdPlaying ? (
        <div className="relative">
          {/* Video Content Area */}
          <div className="relative aspect-video bg-black">
            <Image
              width={500}
              height={500}
              src="/images/adbreak.png"
              alt="Video content"
              className="w-full h-full object-cover"
            />

            {/* Video Player Controls Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
              <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
                {/* Progress Bar */}
                <div className="flex items-center gap-2 text-white text-sm">
                  <span>12:34</span>
                  <div className="flex-1 bg-white/20 rounded-full h-1 relative">
                    <div className=" h-full rounded-full" style={{ width: "45%" }}></div>
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                      style={{ left: "45%" }}
                    ></div>
                  </div>
                  <span>27:48</span>
                </div>

                {/* Control Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20 p-2">
                      <Play className="w-6 h-6" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20 p-2">
                      <Volume2 className="w-5 h-5" />
                    </Button>
                    <span className="text-white text-sm font-medium">The Dark Knight</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20 p-2">
                      <Settings className="w-5 h-5" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/20 p-2">
                      <Maximize className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Ad Break Overlay */}
            <div className="absolute inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center border-none">
              <div className="text-center space-y-3 max-w-md">
                <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full font-semibold text-zinc-500 bg-slate-300">
                  <span className="w-1 h-1 bg-black text-xs rounded-full animate-pulse"></span>
                  Ad break
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-white">Your video will resume in 20 seconds</h3>
                  <p className="">Please watch this short advertisement</p>
                </div>

                <Button
                  onClick={startAd}
                  className="hover:bg-accent  px-8 py-3  font-semibold transition-colors bg-primary text-primary-foreground"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Play Ad
                </Button>
              </div>
            </div>
          </div>

          {/* Video Title and Info */}
          <div className="p-4 border-t bg-zinc-950 border-white rounded-none border-b-0 border-l-0 border-r-0">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-white text-lg font-semibold">The IBJJF Finals (LIVE)</h2>
                <p className="text-gray-400 text-sm mt-1">Current Time: 2h 32m</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                  <span>4.9M views</span>
                  <span>•</span>
                  <span>Live</span>
                </div>
              </div>
              <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                <MoreHorizontal className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="relative aspect-video bg-black">
            <Image
              width={500}
              height={500}
              src="/images/adbreak.png"
              alt="Advertisement"
              className="w-full h-full object-cover"
            />

            {/* Ad Controls Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40">
              {/* Top Ad Indicator */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <div className="px-3 py-1 rounded-full text-sm font-semibold">
                  Ad • {timeLeft}s
                </div>
                <div className="text-white text-sm">
                  {canSkip ? "You can skip this ad" : `Skip in ${Math.max(0, 5 - (20 - timeLeft))}s`}
                </div>
              </div>

              {/* Bottom Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
                <Progress value={progressPercentage} className="w-full h-1" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button size="sm" variant="outline" className="text-white hover:bg-white/20 p-2">
                      <Pause className="w-5 h-5" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20 p-2"
                      onClick={() => setIsMuted(!isMuted)}
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </Button>
                    <span className="text-white text-sm">StreamMax Premium - Ad</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {canSkip && (
                      <Button
                        onClick={skipAd}
                        className="bg-white/60 hover:bg-white/30 text-zinc-100 borderzinc-100/30 px-6 py-0.5 rounded-full text-xs font-semibold"
                      >
                        Skip Ad
                      </Button>
                    )}
                    {timeLeft === 0 && (
                      <Button
                        onClick={continueWatching}
                        className=" text-white px-6 py-2 rounded-md font-semibold"
                      >
                        Continue Watching
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  )
}
