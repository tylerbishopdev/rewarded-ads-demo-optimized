"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, Play, Send } from "lucide-react"

export function ApplicationsAd() {
  const [adWatched, setAdWatched] = useState(false)
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
  })
  const [submitted, setSubmitted] = useState(false)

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
          return prev + 5.55
        })
      }, 300)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adProgress])

  const startAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 dark:from-gray-900 dark:to-gray-800 overflow-y-auto p-4 md:p-6">
      <Card className="w-full max-w-3xl mx-auto border-none shadow-xl">
        <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Job Application Portal
        </CardTitle>
        <CardDescription>Apply for Senior Developer Position - Watch ad to submit application</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className=" border p-4 rounded-lg">
          <h3 className="font-semibold  mb-2">Senior Full-Stack Developer</h3>
          <p className="text-sm  mb-2">TechCorp Inc. • Remote • $120k-150k</p>
          <p className="text-sm ">
            Join our innovative team building next-generation web applications with React, Node.js, and cloud
            technologies.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter your full name"
              disabled={!adWatched}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter your email"
              disabled={!adWatched}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="position">Why are you interested in this position?</Label>
            <Input
              id="position"
              value={formData.position}
              onChange={(e) => handleInputChange("position", e.target.value)}
              placeholder="Brief explanation..."
              disabled={!adWatched}
            />
          </div>

          {!adWatched && !isWatchingAd && (
            <div className="space-y-3">
              <div className="bg-secondary border p-3 rounded-lg">
                <p className="text-secondary-foreground text-[10px] font-mono font-medium">
                  To prevent spam and ensure serious applicants, watch a short ad to unlock the application form.
                </p>
              </div>
              <Button onClick={startAd} className="w-full" size="lg">
                <FileText className="h-4 w-4 mr-2" />
                Watch Ad To Submit Application Form
              </Button>
            </div>
          )}

          {isWatchingAd && (
            <div className="space-y-3">
              <div className="bg-primary text-primary-foreground p-6 rounded-lg text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5 animate-pulse"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-2">🎓</div>
                  <div className="text-lg font-bold mb-2">CareerBoost Academy</div>
                  <div className="text-sm">Land your dream tech job in 12 weeks</div>
                  <div className="text-xs mt-2 opacity-90">95% job placement rate • ISA available</div>
                </div>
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

          {adWatched && !submitted && (
            <div className="space-y-3">
              <div className="p-3 rounded-lg">
                <p className=" text-sm font-medium">
                  ✓ Ad completed! You can now submit your application.
                </p>
              </div>
              <Button type="submit" className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Submit Application
              </Button>
            </div>
          )}

          {submitted && (
            <div className=" p-4 rounded-lg">
              <p className=" font-medium">
                ✓ Application submitted successfully! We'll be in touch soon.
              </p>
            </div>
          )}
        </form>
      </CardContent>
      </Card>
    </div>
  )
}
