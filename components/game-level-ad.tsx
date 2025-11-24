"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Play, X, RotateCcw, Trophy, Heart, Zap, Star, Coins } from "lucide-react"

export function GameLevelAd() {
  const [showAd, setShowAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [adCompleted, setAdCompleted] = useState(false)
  const [gameState, setGameState] = useState<"playing" | "failed" | "completed">("completed")
  const [lives, setLives] = useState(2)
  const [level, setLevel] = useState(5)
  const [score, setScore] = useState(2450)
  const [stars, setStars] = useState(2)
  const [coins, setCoins] = useState(150)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (showAd && !adCompleted) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setAdCompleted(true)
            return 100
          }
          return prev + 6.25 // 16 seconds total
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
    if (gameState === "failed") {
      setLives(3)
      setGameState("playing")
    } else {
      setLevel((prev) => prev + 1)
      setScore((prev) => prev + 500)
      setCoins((prev) => prev + 50)
      setGameState("playing")
    }
    setShowAd(false)
    setAdProgress(0)
    setAdCompleted(false)
  }

  const handleSkipAd = () => {
    setShowAd(false)
    setAdProgress(0)
    setAdCompleted(false)
  }

  const simulateGameOver = () => {
    setGameState("failed")
    setLives(0)
  }

  const simulateNextLevel = () => {
    setLevel((prev) => prev + 1)
    setScore((prev) => prev + 500)
    setGameState("completed")
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 p-6 overflow-y-auto">
      <div className="grid md:grid-cols-2 border bg-card w-full shadow-2xl rounded-lg overflow-hidden">
        <Card className="overflow-hidden border-r-1 border-muted rounded-none">
          <div className=" p-1">
            <CardHeader className=" ">
              <CardTitle className="flex items-center gap-0 bg-none">
                <Trophy className="h-5 w-5" />
                Puzzle Quest
              </CardTitle>
              <CardDescription>Match-3 Adventure Game</CardDescription>
            </CardHeader>
          </div>
          <CardContent className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Level</span>
                <Badge variant="outline">{level}</Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Score</span>
                <Badge variant="outline">{score.toLocaleString()}</Badge>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-destructive" />
                <span className="text-sm font-medium">Lives:</span>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <Heart key={i} className={`h-4 w-4 ${i < lives ? "text-destructive fill-destructive" : "text-muted-foreground"}`} />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Coins className="h-4 w-4" />
                <span className="text-sm font-medium">{coins}</span>
              </div>
            </div>

            <div className="relative aspect-square bg-primary rounded-lg overflow-hidden">
              {gameState === "playing" && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="text-center space-y-2">
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="w-12 h-12  rounded-lg backdrop-blur border border-white/20"></div>
                      ))}
                    </div>
                    <p className="text-primary-foreground font-medium">Game in progress...</p>
                  </div>
                </div>
              )}
              {gameState === "failed" && (
                <div className="absolute inset-0 bg-secondary flex flex-col items-center justify-center">
                  <div className="text-center space-y-3">

                    <p className="text-2xl font-bold ">Game Over!</p>
                    <p className="">Out of lives</p>
                  </div>
                </div>
              )}
              {gameState === "completed" && (
                <div className="absolute inset-0 bg-secondary flex flex-col items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="text-xl animate-bounce">🏆</div>
                    <div>
                      <p className="text-xl font-bold  mb-1">LEVEL {level}</p>
                      <p className="font-mono border bg-blue-500">COMPLETE!</p>
                    </div>
                    <div className="flex justify-center gap-1">
                      {[...Array(3)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < stars ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground fill-muted"}`}
                        />
                      ))}
                    </div>
                    <div className=" backdrop-blur rounded-lg px-4 py-6">
                      <p className="font-bold text-xs">Score: {score}</p>
                      <p className="text-foreground text-xs">+50 coins earned</p>
                    </div>
                  </div>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent">
                <div className="flex gap-2">
                  <Button
                    onClick={simulateGameOver}
                    variant="destructive"
                    size="sm"

                    disabled={gameState === "failed"}
                  >
                    Simulate Loss
                  </Button>
                  <Button
                    onClick={simulateNextLevel}
                    variant="secondary"
                    size="sm"

                    disabled={gameState === "completed"}
                  >
                    Simulate Win
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-muted/0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Continue Playing
            </CardTitle>
            <CardDescription>
              {gameState === "failed" ? "Get more lives to continue" : "Watch ad to proceed to next level"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {gameState === "failed" && (
              <div className="bg-destructive/50 p-4 rounded-lg border">
                <div className="text-center space-y-2">
                  <Heart className="h-8 w-8 mx-auto text-destructive-foreground" />
                  <p className="font-medium text-destructive-foreground">Out of Lives!</p>
                  <p className="text-sx text-destructive-foreground w-96">Watch an ad to gain 3 extra lives to continue</p>
                </div>
              </div>
            )}

            {gameState === "completed" && (
              <div className="space-y-4">
                <div className="bg-secondary p-4 rounded-lg border">
                  <div className="text-center space-y-3">
                    <div className="flex justify-center gap-1 mb-2">
                      {[...Array(3)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < stars ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground fill-muted"}`}
                        />
                      ))}
                    </div>
                    <p className="text-xl font-bold">AWESOME!</p>
                    <p className="font-medium border bg-blue-500">Level {level} Completed</p>
                    <div className="flex justify-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-blue-300">
                        <Trophy className="h-4 w-4" />
                        {score} pts
                      </span>
                      <span className="flex items-center gap-1 text-blue-300">
                        <Coins className="h-4 w-4" />
                        +50
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-center text-sm text-muted-foreground w-96">
                  Watch a short video to continue to Level {level + 1}
                </div>
              </div>
            )}

            {gameState === "playing" && (
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="text-center space-y-2">
                  <Play className="h-8 w-8 mx-auto text-muted-foreground" />
                  <p className="font-medium">Game Active</p>
                  <p className="text-sm text-muted-foreground">
                    Complete the level or run out of lives to see ad options
                  </p>
                </div>
              </div>
            )}

            <Button
              onClick={handleWatchAd}
              className="w-full gap-2 h-12 text-sm font-bold"
              size="lg"
              disabled={gameState === "playing"}
            >
              {gameState === "failed" ? (
                <>
                  <Heart className="h-5 w-5" />
                  Get 3 Extra Lives
                </>
              ) : (
                <>
                  <Play className="h-5 w-5" />
                  Continue to Level {level + 1}
                </>
              )}
            </Button>
            {gameState === "completed" && (
              <Button variant="outline" className="w-full" onClick={() => setGameState("playing")}>
                Exit to Menu
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      {showAd && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Sponsored Break</CardTitle>
              <Button variant="ghost" size="sm" onClick={handleSkipAd}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-primary rounded-lg flex items-center justify-center text-primary-foreground relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10 animate-pulse"></div>
                <div className="text-center relative z-10">
                  <div className="text-5xl mb-2">🎮</div>
                  <h3 className="text-xl font-bold mb-2">Hero Wars</h3>
                  <p className="text-sm opacity-90">Epic RPG Adventure - Play Now!</p>
                  <p className="text-xs opacity-75 mt-1">Join 80M+ players worldwide</p>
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
                  <RotateCcw className="h-4 w-4" />
                  {gameState === "failed" ? "Get 3 Lives" : "Continue to Next Level"}
                </Button>
              ) : (
                <p className="text-center text-sm text-muted-foreground">
                  Please wait {Math.ceil((100 - adProgress) / 6.25)} seconds...
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
