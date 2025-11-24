"use client"

import { useState } from "react"
import { ContentRevealAd } from "@/components/content-reveal-ad"
import { DigitalAssetsAd } from "@/components/digital-assets-ad"
import FulltabsWidget from "@/components/non-block-section-demo"
import { GameLevelAd } from "@/components/game-level-ad"
import { DownloadsAd } from "@/components/downloads-ad"
import { ToolUsageAd } from "@/components/tool-usage-ad"
import { ApplicationsAd } from "@/components/applications-ad"
import { DiscountsAd } from "@/components/discounts-ad"
import { CouponRevealAd } from "@/components/coupon-reveal-ad"
import { ViewListingsAd } from "@/components/view-listings-ad"
import { MusicPlayer } from "@/components/music-player"
import { ViewAdToReadArticle } from "@/components/free-articles-ad"
import { FreeWifiAd } from "@/components/free-wifi-ad"
import { RecipeUnlockAd } from "@/components/recipe-unlock-ad"
import { StreamingAdBreakDemo } from "@/components/streaming-ad-break-demo"
import { ViewingTimeAd } from "@/components/viewing-time-ad"
import { SaasFeaturesAd } from "@/components/saas-features-ad"
import { DeviceFrame } from "@/components/device-frame"
import { DemoCarousel } from "@/components/demo-carousel"

export default function RewardedAdsDemo() {
  const [deviceType, setDeviceType] = useState<"auto" | "mobile" | "desktop">("auto")

  const demos = [
    {
      id: "free-articles",
      title: "Free Articles",
      description: "Watch an ad to unlock premium article content",
      component: <ViewAdToReadArticle />,
    },
    {
      id: "content-reveal",
      title: "Content Reveal",
      description: "Unlock exclusive content by watching a short ad",
      component: <ContentRevealAd />,
    },
    {
      id: "digital-assets",
      title: "Digital Assets",
      description: "Access digital downloads with ad rewards",
      component: <DigitalAssetsAd />,
      deviceType: "desktop" as const,
    },
    {
      id: "non-blocking",
      title: "Non-Blocking Section",
      description: "Browse content while ads load in the background",
      component: <FulltabsWidget />,
      deviceType: "desktop" as const,
    },
    {
      id: "music-player",
      title: "Music Player",
      description: "Skip songs or remove ads by watching rewarded content",
      component: <MusicPlayer />,
      deviceType: "mobile" as const,
    },
    {
      id: "game-level",
      title: "Game Level Unlock",
      description: "Unlock game levels or get extra lives with ads",
      component: <GameLevelAd />,
      deviceType: "desktop" as const,
    },
    {
      id: "downloads",
      title: "Downloads",
      description: "Get faster download speeds by watching ads",
      component: <DownloadsAd />,
    },
    {
      id: "tool-usage",
      title: "Tool Usage",
      description: "Unlock premium tool features with ad rewards",
      component: <ToolUsageAd />,
    },
    {
      id: "applications",
      title: "Applications",
      description: "Access applications by watching rewarded ads",
      component: <ApplicationsAd />,
    },
    {
      id: "discounts",
      title: "Discounts & Offers",
      description: "Unlock exclusive discounts with ad engagement",
      component: <DiscountsAd />,
      deviceType: "mobile" as const,
    },
    {
      id: "coupon-reveal",
      title: "Coupon Reveal",
      description: "Reveal discount coupons by watching ads",
      component: <CouponRevealAd />,
      deviceType: "mobile" as const,
    },
    {
      id: "view-listings",
      title: "View Listings",
      description: "Access property or product listings with ads",
      component: <ViewListingsAd />,
    },
    {
      id: "streaming",
      title: "Streaming Ad Break",
      description: "Watch ads to continue streaming content",
      component: <StreamingAdBreakDemo />,
      deviceType: "desktop" as const,
    },
    {
      id: "free-wifi",
      title: "Free WiFi",
      description: "Get free WiFi access by watching a short ad",
      component: <FreeWifiAd />,
      deviceType: "mobile" as const,
    },
    {
      id: "recipe-unlock",
      title: "Recipe Unlock",
      description: "Unlock full recipe instructions with ad rewards",
      component: <RecipeUnlockAd />,
      deviceType: "mobile" as const,
    },
    {
      id: "viewing-time",
      title: "Extended Viewing Time",
      description: "Watch ads to extend your viewing time",
      component: <ViewingTimeAd />,
      deviceType: "desktop" as const,
    },
    {
      id: "saas-features",
      title: "SaaS Features",
      description: "Unlock premium SaaS features with ad engagement",
      component: <SaasFeaturesAd />,
      deviceType: "desktop" as const,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header>
        <div className="container mx-auto px-4 py-8 pt-12">
          <h1 className="text-3xl font-bold text-center text-foreground">Rewarded Ads Demo</h1>
          <p className="text-muted-foreground mt-2 text-center">
            Interactive examples of rewarded advertising in different contexts
          </p>
        </div>
      </header>

      <main className="container px-4 py-8 mx-auto">
        <DemoCarousel demos={demos} onDeviceTypeChange={setDeviceType} deviceType={deviceType} />
      </main>

      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
          <p>| Created as demonstration by ezoic | www.ezoic.com |</p>
        </div>
      </footer>
    </div>
  )
}
