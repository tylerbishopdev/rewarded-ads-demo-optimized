"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Circle } from "lucide-react"
import { cn } from "@/lib/utils"
import { DeviceFrame } from "@/components/device-frame"

interface DemoCarouselProps {
  demos: {
    id: string
    title: string
    description: string
    component: React.ReactNode
    deviceType?: "auto" | "mobile" | "desktop"
  }[]
  onDeviceTypeChange?: (deviceType: "auto" | "mobile" | "desktop") => void
  deviceType: "auto" | "mobile" | "desktop"
}

export function DemoCarousel({ demos, onDeviceTypeChange, deviceType }: DemoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % demos.length
    setCurrentIndex(nextIndex)
    if (onDeviceTypeChange) {
      onDeviceTypeChange(demos[nextIndex].deviceType || "auto")
    }
  }

  const goToPrevious = () => {
    const prevIndex = (currentIndex - 1 + demos.length) % demos.length
    setCurrentIndex(prevIndex)
    if (onDeviceTypeChange) {
      onDeviceTypeChange(demos[prevIndex].deviceType || "auto")
    }
  }

  const goToIndex = (index: number) => {
    setCurrentIndex(index)
    if (onDeviceTypeChange) {
      onDeviceTypeChange(demos[index].deviceType || "auto")
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        goToNext()
      } else if (e.key === "ArrowLeft") {
        goToPrevious()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const currentDemo = demos[currentIndex]

  return (
    <>
      {/* Navigation controls - ABOVE device frame */}
      <div className="flex flex-col items-center gap-4 pb-6">
        {/* Demo counter */}
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <span>Demo {currentIndex + 1} of {demos.length}</span>
        </div>

        {/* Previous/Next buttons */}
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={goToPrevious}
            className="gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button
            variant="default"
            size="lg"
            onClick={goToNext}
            className="gap-2"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {demos.map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              className={cn(
                "transition-all duration-200 hover:scale-110",
                index === currentIndex
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
              aria-label={`Go to demo ${index + 1}`}
            >
              <Circle
                className={cn(
                  "h-2 w-2",
                  index === currentIndex && "fill-current"
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Demo content wrapped in DeviceFrame */}
      <DeviceFrame deviceType={deviceType}>
        {currentDemo.component}
      </DeviceFrame>

      {/* Component info - BELOW device frame */}
      <div className="text-center space-y-2 pt-6 border-t mt-6">
        <h2 className="text-2xl font-bold">{currentDemo.title}</h2>
        <p className="text-muted-foreground">{currentDemo.description}</p>
        <p className="text-xs text-muted-foreground pt-2">
          Tip: Use keyboard arrow keys (← →) to navigate between demos
        </p>
      </div>
    </>
  )
}
