"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import Image from "next/image"
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Shuffle, Repeat } from "lucide-react"

interface Track {
  id: number
  title: string
  artist: string
  album: string
  duration: number
  cover: string
}

const sampleTracks: Track[] = [
  {
    id: 1,
    title: "Midnight Dreams",
    artist: "Luna Eclipse",
    album: "Nocturnal Vibes",
    duration: 240,
    cover: "/images/album2.jpg",
  },
  {
    id: 2,
    title: "Electric Pulse",
    artist: "Neon Waves",
    album: "Digital Horizons",
    duration: 195,
    cover: "/images/album1.jpg",
  },
  {
    id: 3,
    title: "Ocean Breeze",
    artist: "Coastal Sounds",
    album: "Seaside Sessions",
    duration: 210,
    cover: "/images/album3.jpg",
  },
]

export function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState([75])
  const [isLiked, setIsLiked] = useState(false)
  const [showAdModal, setShowAdModal] = useState(false)
  const [adCountdown, setAdCountdown] = useState(20)
  const [totalListenTime, setTotalListenTime] = useState(0)
  const [canSkipAd, setCanSkipAd] = useState(false)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const adIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const track = sampleTracks[currentTrack]

  // Simulate music playback
  useEffect(() => {
    if (isPlaying && !showAdModal) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 1
          const prevTotal = totalListenTime // Declare prevTotal variable here
          setTotalListenTime(prevTotal + 1)

          if (prevTotal + 1 >= 3 && (prevTotal + 1) % 60 === 3) {
            console.log("[v0] Triggering ad modal after 3 seconds of listening")
            setShowAdModal(true)
            setIsPlaying(false)
            return prev
          }

          if (newTime >= track.duration) {
            handleNext()
            return 0
          }
          return newTime
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying, showAdModal, track.duration, totalListenTime])

  // Ad countdown timer
  useEffect(() => {
    if (showAdModal) {
      setAdCountdown(20)
      setCanSkipAd(false)

      adIntervalRef.current = setInterval(() => {
        setAdCountdown((prev) => {
          if (prev <= 1) {
            setCanSkipAd(true)
            if (adIntervalRef.current) {
              clearInterval(adIntervalRef.current)
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (adIntervalRef.current) {
        clearInterval(adIntervalRef.current)
      }
    }
  }, [showAdModal])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleNext = () => {
    setCurrentTrack((prev) => (prev + 1) % sampleTracks.length)
    setCurrentTime(0)
  }

  const handlePrevious = () => {
    setCurrentTrack((prev) => (prev - 1 + sampleTracks.length) % sampleTracks.length)
    setCurrentTime(0)
  }

  const handleProgressChange = (value: number[]) => {
    setCurrentTime(value[0])
  }

  const handleCloseAd = () => {
    if (canSkipAd) {
      setShowAdModal(false)
      setIsPlaying(true)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const progressPercentage = (currentTime / track.duration) * 100

  return (
    <div className="w-full h-full bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-4">
      <Card className="w-full bg-background/95 backdrop-blur-lg border-none shadow-xl">
        <CardContent className="p-4">
          {/* Album Cover */}
          <div className="relative mb-6 w-full aspect-square">
            <Image
              src={track.cover || "/images/album2.jpg"}
              alt={`${track.title} cover`}
              fill
              sizes="(max-width: 640px) 100vw, 400px"
              className="rounded-lg shadow-2xl object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent rounded-lg" />
          </div>

          {/* Track Info */}
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold mb-1 text-balance">{track.title}</h2>
            <p className="text-foreground/70 mb-1">{track.artist}</p>
            <p className="text-foreground/50 text-sm">{track.album}</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <Slider
              value={[currentTime]}
              max={track.duration}
              step={1}
              onValueChange={handleProgressChange}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-foreground/70 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(track.duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <Button variant="ghost" size="icon" className="text-foreground/70 hover:text-foreground hover:bg-foreground/10">
              <Shuffle className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevious}
              className="text-foreground/70 hover:text-foreground hover:bg-foreground/10"
            >
              <SkipBack className="h-5 w-5" />
            </Button>

            <Button onClick={handlePlayPause} size="icon" className="h-12 w-12 bg-primary text-primary-foreground hover:bg-primary/90">
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleNext}
              className="text-foreground/70 hover:text-foreground hover:bg-foreground/10"
            >
              <SkipForward className="h-5 w-5" />
            </Button>

            <Button variant="ghost" size="icon" className="text-foreground/70 hover:text-foreground hover:bg-foreground/10">
              <Repeat className="h-4 w-4" />
            </Button>
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsLiked(!isLiked)}
              className={`${isLiked ? "text-destructive" : "text-foreground/70"} hover:text-destructive hover:bg-foreground/10`}
            >
              <Heart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
            </Button>

            <div className="flex items-center gap-2 flex-1 max-w-32 ml-4">
              <Volume2 className="h-4 w-4 text-foreground/70" />
              <Slider value={volume} max={100} step={1} onValueChange={setVolume} className="flex-1" />
            </div>
          </div>

          {/* Listen Time Debug Info */}
          <div className="mt-4 text-xs text-foreground/50 text-center">
            Total listen time: {Math.floor(totalListenTime / 60)}:{(totalListenTime % 60).toString().padStart(2, "0")}
            {totalListenTime < 3 && <div className="text-accent mt-1">Ad in {3 - totalListenTime} seconds</div>}
          </div>
        </CardContent>
      </Card>

      {/* Ad Modal */}
      <Dialog open={showAdModal} onOpenChange={setShowAdModal}>
        <DialogContent className="max-w-md bg-gradient-to-br from-zinc-900 to-zinc-950 text-foreground border-none">
          <DialogHeader>
            <DialogTitle className="text-center text-xl font-bold">Advertisement</DialogTitle>
          </DialogHeader>

          <div className="text-center py-6">
            <div className="mb-6">
              <Image
                src="/images/premiumservice.jpg"
                alt="Premium Music Ad"
                width={300}
                height={169}
                className="mx-auto rounded-lg shadow-lg w-full h-auto max-w-sm"
              />
            </div>

            <h3 className="text-lg font-semibold mb-2">Upgrade to Premium!</h3>
            <p className="text-foreground/90 mb-4">
              Enjoy unlimited music without ads. Get premium features and high-quality audio.
            </p>

            <div className="mb-6">
              <div className="text-3xl font-bold mb-2">{adCountdown > 0 ? adCountdown : "✓"}</div>
              <Progress value={((20 - adCountdown) / 20) * 100} className="w-full h-2 bg-foreground/20" />
            </div>

            <div className="space-y-2">
              <Button
                onClick={handleCloseAd}
                disabled={!canSkipAd}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {canSkipAd ? "Continue Listening" : `Wait ${adCountdown}s`}
              </Button>

              <Button variant="outline" className="w-full border-foreground text-foreground hover:bg-foreground/10 bg-transparent">
                Get Premium - $9.99/month
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
