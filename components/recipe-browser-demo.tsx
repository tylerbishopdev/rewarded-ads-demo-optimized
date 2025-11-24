"use client"

import { useState } from "react"
import { BrowserChrome } from "./browser-chrome"
import { RecipePage } from "./recipe-page"
import { VideoAdOverlay } from "./video-ad-overlay"

export function RecipeBrowserDemo() {
  const [adState, setAdState] = useState<"locked" | "playing" | "completed">("locked")

  const handleWatchAd = () => {
    setAdState("playing")
  }

  const handleAdComplete = () => {
    setAdState("completed")
  }

  return (
    <BrowserChrome
      url="www.tastyrecipes.com/creamy-tuscan-pasta"
      overlay={adState === "playing" ? <VideoAdOverlay onComplete={handleAdComplete} /> : null}
    >
      <RecipePage isUnlocked={adState === "completed"} onWatchAd={handleWatchAd} />
    </BrowserChrome>
  )
}
