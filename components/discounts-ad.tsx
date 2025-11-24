"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Crown, Play, CreditCard, Lock, ShoppingCart, X, Check } from "lucide-react"

export function DiscountsAd() {
  const [adWatched, setAdWatched] = useState(false)
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [discountUnlocked, setDiscountUnlocked] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState("premium")
  const [showCheckout, setShowCheckout] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isWatchingAd && adProgress < 100) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setIsWatchingAd(false)
            setAdWatched(true)
            setDiscountUnlocked(true)
            return 100
          }
          return prev + 5
        })
      }, 350)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adProgress])

  const startAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)
  }

  const handleProceedToCheckout = () => {
    setShowCheckout(true)
  }

  const handleCompleteOrder = () => {
    setOrderComplete(true)
    setShowCheckout(false)
  }

  const handleSkipAd = () => {
    setIsWatchingAd(false)
    setAdProgress(0)
  }

  const resetDemo = () => {
    setAdWatched(false)
    setIsWatchingAd(false)
    setAdProgress(0)
    setDiscountUnlocked(false)
    setShowCheckout(false)
    setOrderComplete(false)
  }

  const getPrice = () => {
    const originalPrice = selectedPlan === "premium" ? 39 : 29
    if (discountUnlocked && selectedPlan === "premium") {
      return 29 // Premium with $10 discount
    }
    return originalPrice
  }

  const getSavings = () => {
    if (discountUnlocked && selectedPlan === "premium") {
      return 10
    }
    return 0
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:to-gray-800 overflow-y-auto">
      <Card className="w-full border-none rounded-none bg-card/95 backdrop-blur">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5" />
            Premium Membership Upgrade
          </CardTitle>
          <CardDescription>Watch ad to unlock free premium membership upgrade</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!orderComplete && (
            <div className="border rounded-lg p-6 space-y-4">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold mb-2">Choose Your Plan</h3>
                <p className="text-sm text-muted-foreground">Upgrade to premium for exclusive features</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Basic Plan */}
                <div
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedPlan === "basic" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setSelectedPlan("basic")}
                >
                  <div className="text-center">
                    <h4 className="font-semibold text-sm">Basic</h4>
                    <div className="text-2xl font-bold mt-2">$29</div>
                    <div className="text-xs text-muted-foreground">/month</div>
                  </div>
                  <ul className="text-xs mt-3 space-y-1">
                    <li>• 5 projects</li>
                    <li>• Basic templates</li>
                    <li>• Email support</li>
                  </ul>
                </div>

                {/* Premium Plan */}
                <div
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-colors relative ${
                    selectedPlan === "premium" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setSelectedPlan("premium")}
                >
                  {discountUnlocked && selectedPlan === "premium" && (
                    <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-secondary text-secondary-foreground">
                      $10 OFF!
                    </Badge>
                  )}
                  <div className="text-center">
                    <h4 className="font-semibold text-sm">Premium</h4>
                    <div className="text-2xl font-bold mt-2">
                      {discountUnlocked && selectedPlan === "premium" ? (
                        <>
                          <span className="line-through text-muted-foreground text-lg">$39</span>
                          <span className="text-primary ml-2">$29</span>
                        </>
                      ) : (
                        "$39"
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">/month</div>
                  </div>
                  <ul className="text-xs mt-3 space-y-1">
                    <li>• Unlimited projects</li>
                    <li>• Premium templates</li>
                    <li>• Priority support</li>
                    <li>• Advanced analytics</li>
                  </ul>
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Selected Plan:</span>
                  <span className="font-bold capitalize">{selectedPlan}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{selectedPlan === "premium" ? "Premium Plan" : "Basic Plan"}:</span>
                  <span className="font-bold">${selectedPlan === "premium" ? "39" : "29"}.00</span>
                </div>
                {discountUnlocked && selectedPlan === "premium" && (
                  <div className="flex items-center justify-between text-primary">
                    <span className="font-medium">Ad Reward Discount:</span>
                    <span className="font-bold">-$10.00</span>
                  </div>
                )}
                <div className="border-t pt-2 flex items-center justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className={getSavings() > 0 ? "text-primary" : ""}>${getPrice()}.00</span>
                </div>
              </div>

              {/* Unlock Discount or Proceed */}
              {!discountUnlocked && selectedPlan === "premium" && !isWatchingAd && (
                <div className="space-y-3">
                  <div className="bg-secondary border p-4 rounded-lg flex items-center gap-3">
                    <Lock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-secondary-foreground text-sm font-medium">
                        🎯 Special Offer: Watch a short ad to unlock $10 discount!
                      </p>
                      <p className="text-muted-foreground text-xs mt-1">Save $10/month with this exclusive offer</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button onClick={startAd} variant="outline" className="gap-2">
                      <Play className="h-4 w-4" />
                      Watch Ad for $10 Off
                    </Button>
                    <Button onClick={handleProceedToCheckout} className="gap-2">
                      <ShoppingCart className="h-4 w-4" />
                      Proceed to Checkout
                    </Button>
                  </div>
                </div>
              )}

              {(discountUnlocked || selectedPlan === "basic") && !isWatchingAd && (
                <Button onClick={handleProceedToCheckout} className="w-full gap-2" size="lg">
                  <ShoppingCart className="h-4 w-4" />
                  Proceed to Checkout - ${getPrice()}.00/month
                </Button>
              )}
            </div>
          )}

          {isWatchingAd && (
            <div className="space-y-3">
              <div className="bg-primary text-primary-foreground p-6 rounded-lg text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5 animate-pulse"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-2">☁️</div>
                  <div className="text-lg font-bold mb-2">CloudSync Pro</div>
                  <div className="text-sm">Seamlessly sync your files across all devices</div>
                  <div className="text-xs mt-2 opacity-90">Enterprise security • 99.9% uptime</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Unlocking discount...</span>
                  <span>{Math.round(adProgress)}%</span>
                </div>
                <Progress value={adProgress} className="w-full" />
              </div>
            </div>
          )}

          {adWatched && !showCheckout && !orderComplete && (
            <div className="space-y-3">
              <div className="bg-secondary border p-4 rounded-lg">
                <p className="text-secondary-foreground text-sm font-medium">
                  ✓ Discount unlocked! $10 off Premium membership applied.
                </p>
                <p className="text-muted-foreground text-xs mt-1">Your Premium plan is now just $29/month!</p>
              </div>
              <Button onClick={handleProceedToCheckout} className="w-full gap-2" size="lg">
                <ShoppingCart className="h-4 w-4" />
                Proceed to Checkout - ${getPrice()}.00/month
              </Button>
            </div>
          )}

          {orderComplete && (
            <div className="space-y-4">
              <div className="bg-secondary border p-6 rounded-lg text-center">
                <div className="text-4xl mb-3">🎉</div>
                <h3 className="text-xl font-bold mb-2">Order Complete!</h3>
                <p className="text-secondary-foreground mb-4">
                  Welcome to {selectedPlan === "premium" ? "Premium" : "Basic"} membership!
                </p>
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Plan:</strong> {selectedPlan === "premium" ? "Premium" : "Basic"}
                  </p>
                  <p className="text-sm">
                    <strong>Price:</strong> ${getPrice()}.00/month
                  </p>
                  {getSavings() > 0 && (
                    <p className="text-sm text-primary">
                      <strong>You saved:</strong> $10.00/month with ad discount!
                    </p>
                  )}
                </div>
              </div>
              <Button onClick={resetDemo} variant="outline" className="w-full">
                Reset Demo
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Complete Your Order</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setShowCheckout(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <h4 className="font-semibold">Order Summary</h4>
                <div className="flex justify-between text-sm">
                  <span>{selectedPlan === "premium" ? "Premium" : "Basic"} Plan:</span>
                  <span>${selectedPlan === "premium" ? "39" : "29"}.00</span>
                </div>
                {getSavings() > 0 && (
                  <div className="flex justify-between text-sm text-primary">
                    <span>Ad Discount:</span>
                    <span>-$10.00</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total:</span>
                  <span>${getPrice()}.00/month</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full p-2 border rounded-md bg-background"
                    defaultValue="demo@example.com"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Payment Method</label>
                  <div className="border rounded-md p-3 bg-muted">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      <span className="text-sm">•••• •••• •••• 4242</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button onClick={handleCompleteOrder} className="w-full gap-2" size="lg">
                <Check className="h-4 w-4" />
                Complete Purchase - ${getPrice()}.00/month
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
