"use client"

import { useState, useEffect } from "react"
import { X, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface VideoAdOverlayProps {
  onComplete: () => void
}

export function VideoAdOverlay({ onComplete }: VideoAdOverlayProps) {
  const [timeRemaining, setTimeRemaining] = useState(15)
  const [isMuted, setIsMuted] = useState(false)
  const [canSkip, setCanSkip] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          setCanSkip(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const progress = ((15 - timeRemaining) / 15) * 100

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/95 p-4">
      <div className="flex w-full max-w-lg flex-col items-center gap-2">
        {/* Ad Label */}
        <div className="flex items-center gap-2">
          <span className="rounded bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">AD</span>
          <span className="text-xs text-white/60 sm:text-sm">Your recipe unlocks after this ad</span>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-neutral-900">
          {/* Mock Video Ad */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
            <div className="px-4 text-center text-white">
              <div className="mb-1 text-3xl sm:text-4xl">🍳</div>
              <h3 className="mb-1 text-base font-bold sm:text-xl">CookMaster Pro</h3>
              <p className="mb-2 text-xs text-white/80 sm:text-sm">The ultimate kitchen companion</p>
              <div className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-purple-600 sm:px-4 sm:py-1.5 sm:text-sm">
                Get 50% Off Today
              </div>
            </div>

            {/* Animated elements */}
            <div className="absolute right-3 top-3 animate-bounce text-xl sm:text-2xl">✨</div>
            <div className="absolute bottom-6 left-6 animate-pulse text-lg sm:text-xl">🥘</div>
          </div>

          {/* Video Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 sm:p-3">
            <div className="mb-1.5">
              <Progress value={progress} className="h-1 bg-white/30" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="rounded-full p-1 text-white transition hover:bg-white/20"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <span className="text-xs text-white/80">Ad • {timeRemaining}s</span>
              </div>

              {canSkip ? (
                <Button onClick={onComplete} variant="secondary" size="sm" className="h-7 gap-1 text-xs">
                  Continue <X className="h-3 w-3" />
                </Button>
              ) : (
                <div className="flex items-center gap-1.5 rounded-md bg-white/10 px-2 py-1 text-xs text-white/80">
                  <div className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Skip in {timeRemaining}s
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Ad Info */}
        <div className="flex w-full items-center justify-between text-xs text-white/40">
          <span>Sponsored by CookMaster Pro</span>
          <button className="hover:text-white/60">Why this ad?</button>
        </div>
      </div>
    </div>
  )
}
