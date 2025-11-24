"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Newspaper, Play, CheckCircle, Clock, User } from "lucide-react"

export function ViewAdToReadArticle() {
  const [stage, setStage] = useState<"locked" | "watching" | "unlocked">("locked")
  const [progress, setProgress] = useState(0)
  const [timeLeft, setTimeLeft] = useState(25)

  const startAd = () => {
    setStage("watching")
    setProgress(0)
    setTimeLeft(25)
  }

  useEffect(() => {
    if (stage === "watching" && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1)
        setProgress(((25 - timeLeft + 1) / 25) * 100)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (stage === "watching" && timeLeft === 0) {
      setStage("unlocked")
    }
  }, [stage, timeLeft])

  return (
    <div className="w-full h-full  dark:to-gray-800 overflow-y-auto p-0 md:p-0">
      <Card className="w-full  lg:p-10 p-4 justify-center mx-auto border-none shadow-xl">
        <CardHeader>
          <div className="flex items-center mx-auto gap-4">
            <div className="p-3 bg-secondary/10 rounded-full">
              <Newspaper className="h-8 w-8 text-secondary" />
            </div>
            <div className="flex-1 mx-auto">
              <div className="flex items-center gap-2 mb-2 mx-auto ">
                <Badge variant="secondary">Premium Article</Badge>
                <Badge variant="outline">Technology</Badge>
              </div>
              <CardTitle className="text-2xl text-balance">
                The Future of Artificial Intelligence: What Experts Predict for 2025
              </CardTitle>
              <CardDescription className="text-base mt-2">
                An in-depth analysis of emerging AI trends, breakthrough technologies, and their potential impact on
                various industries.
              </CardDescription>
              <div className="flex items-center mx-auto gap-4 mt-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Dr. Sarah Chen
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  12 min read
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 mx-auto">
          <div className="prose prose-sm `max-w-non mx-auto`">
            <p className="text-muted-foreground leading-relaxed">
              Artificial intelligence continues to evolve at an unprecedented pace, with 2024 marking several significant
              breakthroughs in machine learning, natural language processing, and autonomous systems. As we look toward
              2025, industry experts are making bold predictions about the next wave of AI innovations...
            </p>

            {stage === "locked" && (
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10"></div>
                <div className="blur-sm">
                  <p className="text-muted-foreground leading-relaxed">
                    The integration of AI into everyday business operations has reached a tipping point, with companies
                    reporting significant improvements in efficiency and decision-making capabilities. Recent studies
                    indicate that organizations implementing AI-driven solutions have seen productivity increases of up to
                    40% in specific departments...
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    However, with great power comes great responsibility. The ethical implications of advanced AI systems
                    are becoming increasingly important as these technologies become more sophisticated and widespread...
                  </p>
                </div>
              </div>
            )}
          </div>

          {stage === "locked" && (
            <div className="text-center space-y-4 pt-4 border-t">
              <p className="text-muted-foreground">
                Continue reading this premium article by watching a brief 25-second ad
              </p>
              <Button onClick={startAd} size="lg" className="gap-2">
                <Play className="h-4 w-4" />
                Watch Ad to Continue Reading
              </Button>
              <p className="text-xs text-muted-foreground">Free access • No registration required</p>
            </div>
          )}

          {stage === "watching" && (
            <div className="space-y-4 pt-4 border-t">
              <div className="bg-gradient-to-r from-secondary/20 to-primary/20 rounded-lg p-8 text-center">
                <div className="animate-pulse">
                  <div className="text-2xl font-bold mb-2">🚀 TechNews Pro</div>
                  <div className="text-sm text-muted-foreground">
                    Stay ahead with premium tech insights - Subscribe for unlimited access
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Unlocking article in {timeLeft} seconds...</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </div>
          )}

          {stage === "unlocked" && (
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-2 text-green-600 py-4 border-t">
                <CheckCircle className="h-5 w-5" />
                <span className="font-semibold">Article Unlocked!</span>
              </div>

              <div className="prose prose-sm max-w-none space-y-4">
                <p className="text-foreground leading-relaxed">
                  The integration of AI into everyday business operations has reached a tipping point, with companies
                  reporting significant improvements in efficiency and decision-making capabilities. Recent studies
                  indicate that organizations implementing AI-driven solutions have seen productivity increases of up to
                  40% in specific departments.
                </p>

                <p className="text-foreground leading-relaxed">
                  However, with great power comes great responsibility. The ethical implications of advanced AI systems
                  are becoming increasingly important as these technologies become more sophisticated and widespread.
                  Leading researchers emphasize the need for robust governance frameworks and transparent development
                  practices.
                </p>

                <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Key Predictions for 2025</h3>

                <ul className="space-y-2 text-foreground">
                  <li>• Multimodal AI systems will become mainstream in enterprise applications</li>
                  <li>• AI-powered code generation will transform software development workflows</li>
                  <li>• Autonomous agents will handle complex business processes end-to-end</li>
                  <li>• Real-time AI translation will break down language barriers globally</li>
                </ul>

                <p className="text-foreground leading-relaxed">
                  As we move into 2025, the convergence of AI with other emerging technologies like quantum computing and
                  edge computing promises to unlock new possibilities that were previously unimaginable. The organizations
                  that adapt quickly to these changes will likely gain significant competitive advantages in their
                  respective markets.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
