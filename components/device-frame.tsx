"use client"

import { cn } from "@/lib/utils"
import { Monitor, Smartphone } from "lucide-react"
import { useEffect, useState } from "react"

interface DeviceFrameProps {
  children: React.ReactNode
  className?: string
  deviceType?: "auto" | "mobile" | "desktop"
}

export function DeviceFrame({ children, className, deviceType = "auto" }: DeviceFrameProps) {
  const [autoMobile, setAutoMobile] = useState(false)

  useEffect(() => {
    if (deviceType === "auto") {
      const checkMobile = () => {
        setAutoMobile(window.innerWidth < 768)
      }

      checkMobile()
      window.addEventListener('resize', checkMobile)

      return () => window.removeEventListener('resize', checkMobile)
    }
  }, [deviceType])

  const isMobile = deviceType === "mobile" || (deviceType === "auto" && autoMobile)

  return (
    <div className={cn("w-full flex flex-col items-center justify-center", className)}>
      {/* Device type indicator */}
      <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
        {isMobile ? (
          <>
            <Smartphone className="h-4 w-4" />
            <span>Mobile View</span>
          </>
        ) : (
          <>
            <Monitor className="h-4 w-4" />
            <span>Desktop View</span>
          </>
        )}
      </div>

      {/* Device frame */}
      <div
        className={cn(
          "relative bg-background border-4 rounded-2xl shadow-2xl transition-all duration-300",
          isMobile
            ? "border-gray-800 w-[375px] max-w-[90vw]" // iPhone-like dimensions
            : "border-gray-700 w-full max-w-[1200px]" // Desktop browser
        )}
      >
        {/* Browser chrome (desktop only) */}
        {!isMobile && (
          <div className="bg-gray-800 rounded-t-xl p-3 flex items-center gap-2 border-b border-gray-700">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex-1 mx-4 bg-gray-900 rounded px-3 py-1 text-xs text-gray-400">
              rewarded-ads-demo.ezoic.com
            </div>
          </div>
        )}

        {/* Mobile notch (mobile only) */}
        {isMobile && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10" />
        )}

        {/* Content area with scroll - fills device like real app */}
        <div
          className={cn(
            "overflow-y-auto overflow-x-hidden bg-background",
            isMobile ? "rounded-b-xl h-[667px] pt-6" : "rounded-b-lg h-[700px]"
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
