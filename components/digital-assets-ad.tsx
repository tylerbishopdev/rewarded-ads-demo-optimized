"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Gift, Play, Wallet, TrendingUp, TrendingDown, Eye, EyeOff, Send, Download, History, Lock, Plus, X } from "lucide-react"

export function DigitalAssetsAd() {
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [adCompleted, setAdCompleted] = useState(false)
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [earnedReward, setEarnedReward] = useState(false)
  const [showEarnModal, setShowEarnModal] = useState(false)

  // Portfolio state
  const [portfolio, setPortfolio] = useState([
    { symbol: "BTC", name: "Bitcoin", balance: 0.00234567, price: 43250.00, change: 2.34 },
    { symbol: "ETH", name: "Ethereum", balance: 0.15789, price: 2580.45, change: -1.22 },
    { symbol: "USDC", name: "USD Coin", balance: 250.00, price: 1.00, change: 0.00 },
    { symbol: "SOL", name: "Solana", balance: 5.2345, price: 98.76, change: 4.56 }
  ])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isWatchingAd && !adCompleted) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setAdCompleted(true)
            return 100
          }
          return prev + 5 // 20 seconds total
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adCompleted])

  const handleWatchAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)
    setAdCompleted(false)
  }

  const handleClaimReward = () => {
    // Add some crypto reward
    setPortfolio(prev => prev.map(asset => {
      if (asset.symbol === "USDC") {
        return { ...asset, balance: asset.balance + 5.00 }
      }
      return asset
    }))
    setIsWatchingAd(false)
    setAdProgress(0)
    setAdCompleted(false)
    setEarnedReward(true)
    setShowEarnModal(false)
    // Reset after 5 seconds
    setTimeout(() => setEarnedReward(false), 5000)
  }

  const handleSkipAd = () => {
    setIsWatchingAd(false)
    setAdProgress(0)
    setAdCompleted(false)
    setShowEarnModal(false)
  }

  const getTotalValue = () => {
    return portfolio.reduce((total, asset) => total + (asset.balance * asset.price), 0)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  const formatCrypto = (amount: number, symbol: string) => {
    const decimals = symbol === "USDC" ? 2 : 8
    return `${amount.toFixed(decimals)} ${symbol}`
  }

  const resetDemo = () => {
    setPortfolio([
      { symbol: "BTC", name: "Bitcoin", balance: 0.00234567, price: 43250.00, change: 2.34 },
      { symbol: "ETH", name: "Ethereum", balance: 0.15789, price: 2580.45, change: -1.22 },
      { symbol: "USDC", name: "USD Coin", balance: 250.00, price: 1.00, change: 0.00 },
      { symbol: "SOL", name: "Solana", balance: 5.2345, price: 98.76, change: 4.56 }
    ])
    setEarnedReward(false)
    setIsWatchingAd(false)
    setAdProgress(0)
    setAdCompleted(false)
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 overflow-y-auto">
      <Card className="w-full border-none bg-card/95 backdrop-blur m-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wallet className="h-6 w-6" />
              <CardTitle>CryptoWallet Pro</CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setBalanceVisible(!balanceVisible)}
              >
                {balanceVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          <CardDescription>Your digital asset portfolio</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Portfolio Overview */}
          <div className="bg-muted/50 p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Total Portfolio Value</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowEarnModal(true)}
                className="gap-2"
              >
                <Plus className="h-4 w-4" />
                Earn More
              </Button>
            </div>
            <div className="text-3xl font-bold mb-2">
              {balanceVisible ? formatCurrency(getTotalValue()) : "••••••"}
            </div>
            <div className="flex items-center gap-2 text-sm text-primary">
              <TrendingUp className="h-4 w-4" />
              <span>+2.41% (24h)</span>
            </div>
          </div>

          {/* Asset List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Assets</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Send className="h-4 w-4" />
                  Send
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  Receive
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {portfolio.map((asset) => (
                <div key={asset.symbol} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-bold text-sm">{asset.symbol}</span>
                    </div>
                    <div>
                      <p className="font-medium">{asset.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {balanceVisible ? formatCrypto(asset.balance, asset.symbol) : "••••••"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      {balanceVisible ? formatCurrency(asset.balance * asset.price) : "••••••"}
                    </p>
                    <div className={`flex items-center gap-1 text-sm ${
                      asset.change >= 0 ? "text-primary" : "text-destructive"
                    }`}>
                      {asset.change >= 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      <span>{Math.abs(asset.change)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3">
            <Button variant="outline" className="gap-2">
              <History className="h-4 w-4" />
              History
            </Button>
            <Button variant="outline" className="gap-2">
              <Lock className="h-4 w-4" />
              Stake
            </Button>
            <Button variant="outline" className="gap-2" onClick={() => setShowEarnModal(true)}>
              <Gift className="h-4 w-4" />
              Earn
            </Button>
          </div>

          {earnedReward && (
            <div className="bg-secondary border p-4 rounded-lg">
              <div className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-secondary-foreground">
                    ✓ Reward Earned! +5.00 USDC added to your wallet
                  </p>
                  <p className="text-sm text-muted-foreground">Watch more ads to earn additional crypto rewards</p>
                </div>
              </div>
            </div>
          )}

          <Button onClick={resetDemo} variant="outline" className="w-full">
            Reset Demo
          </Button>
        </CardContent>
      </Card>

      {/* Earn Modal */}
      {showEarnModal && !isWatchingAd && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Earn Free Crypto</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setShowEarnModal(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-secondary p-4 rounded-lg text-center">
                <Gift className="h-12 w-12 mx-auto mb-3 text-primary" />
                <h3 className="font-semibold mb-2">Watch & Earn</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Watch a 20-second ad to earn free USDC tokens
                </p>
                <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
                  <p className="font-medium text-primary">Reward: +5.00 USDC</p>
                  <p className="text-xs text-muted-foreground mt-1">≈ $5.00 USD</p>
                </div>
              </div>

              <Button onClick={handleWatchAd} className="w-full gap-2" size="lg">
                <Play className="h-4 w-4" />
                Start Earning (20s ad)
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Ads help support free crypto rewards for our community
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Ad Playing Modal */}
      {isWatchingAd && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Sponsored Content</CardTitle>
              <Button variant="ghost" size="sm" onClick={handleSkipAd}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-primary rounded-lg flex items-center justify-center text-primary-foreground relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5 animate-pulse"></div>
                <div className="text-center relative z-10">
                  <div className="text-5xl mb-2">🚀</div>
                  <h3 className="text-xl font-bold mb-2">CryptoPro Exchange</h3>
                  <p className="text-sm opacity-90">Trade with 0.1% fees - Join 5M+ users</p>
                  <p className="text-xs opacity-75 mt-1">Sign up bonus: $25 BTC</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Earning crypto reward...</span>
                  <span>{Math.round(adProgress)}%</span>
                </div>
                <Progress value={adProgress} className="h-2" />
              </div>
              {adCompleted ? (
                <Button onClick={handleClaimReward} className="w-full gap-2">
                  <Gift className="h-4 w-4" />
                  Claim 5.00 USDC
                </Button>
              ) : (
                <p className="text-center text-sm text-muted-foreground">
                  Please wait {Math.ceil((100 - adProgress) / 5)} seconds...
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
