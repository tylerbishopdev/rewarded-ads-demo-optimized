import type React from "react"
import { ChevronLeft, ChevronRight, RotateCw, Lock, Star, MoreHorizontal } from "lucide-react"

interface BrowserChromeProps {
  url: string
  children: React.ReactNode
  overlay?: React.ReactNode
}

export function BrowserChrome({ url, children, overlay }: BrowserChromeProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-border bg-muted px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-yellow-400" />
            <div className="h-3 w-3 rounded-full bg-green-400" />
          </div>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <MoreHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Navigation bar */}
      <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-3 py-2">
        <div className="flex items-center gap-1">
          <button className="rounded p-1 text-muted-foreground hover:bg-muted">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button className="rounded p-1 text-muted-foreground hover:bg-muted">
            <ChevronRight className="h-4 w-4" />
          </button>
          <button className="rounded p-1 text-muted-foreground hover:bg-muted">
            <RotateCw className="h-4 w-4" />
          </button>
        </div>

        {/* URL bar */}
        <div className="flex flex-1 items-center gap-2 rounded-full bg-background px-3 py-1.5 text-sm">
          <Lock className="h-3.5 w-3.5 text-green-600" />
          <span className="text-muted-foreground">https://</span>
          <span className="truncate text-foreground">{url}</span>
        </div>

        <button className="rounded p-1 text-muted-foreground hover:bg-muted">
          <Star className="h-4 w-4" />
        </button>
      </div>

      <div className="relative h-[70vh] bg-background">
        <div className={`h-full ${overlay ? "overflow-hidden" : "overflow-y-auto"}`}>{children}</div>
        {overlay}
      </div>
    </div>
  )
}
