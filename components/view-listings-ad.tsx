"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Home, Play, MapPin, Bed, Bath, Square, X, Calendar, Phone, Mail } from "lucide-react"

export function ViewListingsAd() {
  const [adWatched, setAdWatched] = useState(false)
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [viewsRemaining, setViewsRemaining] = useState(1)
  const [maxViews] = useState(5)
  const [selectedListing, setSelectedListing] = useState<any>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isWatchingAd && adProgress < 100) {
      interval = setInterval(() => {
        setAdProgress((prev) => {
          if (prev >= 100) {
            setIsWatchingAd(false)
            setAdWatched(true)
            setViewsRemaining(maxViews)
            return 100
          }
          return prev + 5.88
        })
      }, 300)
    }
    return () => clearInterval(interval)
  }, [isWatchingAd, adProgress])

  const startAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)
  }

  const viewListing = (listing: any) => {
    if (viewsRemaining > 0) {
      setViewsRemaining((prev) => prev - 1)
      setSelectedListing(listing)
    }
  }

  const closeDetails = () => {
    setSelectedListing(null)
  }

  const resetDemo = () => {
    setViewsRemaining(1)
    setAdWatched(false)
    setAdProgress(0)
    setSelectedListing(null)
  }

  const listings = [
    {
      id: 1,
      title: "Modern Downtown Apartment",
      price: "$2,400/month",
      location: "Downtown District",
      beds: 2,
      baths: 2,
      sqft: 1200,
      image: "/modern-apartment.png",
      description:
        "Stunning modern apartment in the heart of downtown with floor-to-ceiling windows, hardwood floors, and premium finishes. Walking distance to restaurants, shopping, and public transit.",
      amenities: ["In-unit laundry", "Gym access", "Rooftop terrace", "Parking included", "Pet-friendly"],
      contact: {
        agent: "Sarah Johnson",
        phone: "(555) 123-4567",
        email: "sarah@realty.com",
      },
      availableDate: "March 1, 2024",
    },
    {
      id: 2,
      title: "Cozy Suburban House",
      price: "$3,200/month",
      location: "Maple Heights",
      beds: 3,
      baths: 2,
      sqft: 1800,
      image: "/suburban-house.png",
      description:
        "Beautiful family home in quiet neighborhood with large backyard, updated kitchen, and spacious living areas. Great schools nearby and family-friendly community.",
      amenities: ["Large backyard", "2-car garage", "Updated kitchen", "Fireplace", "Storage shed"],
      contact: {
        agent: "Mike Chen",
        phone: "(555) 987-6543",
        email: "mike@realty.com",
      },
      availableDate: "February 15, 2024",
    },
    {
      id: 3,
      title: "Luxury Penthouse Suite",
      price: "$4,500/month",
      location: "Skyline Tower",
      beds: 2,
      baths: 3,
      sqft: 2000,
      image: "/luxury-penthouse-view.png",
      description:
        "Exclusive penthouse with panoramic city views, marble countertops, and premium appliances. Building features concierge service and luxury amenities.",
      amenities: ["City views", "Marble finishes", "Concierge", "Pool & spa", "Wine storage"],
      contact: {
        agent: "Emma Rodriguez",
        phone: "(555) 456-7890",
        email: "emma@luxuryrealty.com",
      },
      availableDate: "Available now",
    },
  ]

  return (
    <div className="w-full h-full bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50 dark:from-gray-900 dark:to-gray-800 overflow-y-auto p-4 md:p-6">
      <Card className="w-full max-w-3xl mx-auto border-none shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-5 w-5" />
            Real Estate Listings
          </CardTitle>
          <CardDescription>Browse premium properties - Watch ads to unlock more listings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <span className="font-medium">Listing Views</span>
              <p className="text-sm text-muted-foreground">1 free view, then watch ads for more</p>
            </div>
            <Badge variant={viewsRemaining === 0 ? "destructive" : "default"}>{viewsRemaining} remaining</Badge>
          </div>

          <div className="space-y-4">
            {listings.map((listing) => (
              <div key={listing.id} className="border rounded-lg p-4">
                <div className="flex gap-4">
                  <img
                    src={listing.image || "/placeholder.svg"}
                    alt={listing.title}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{listing.title}</h3>
                    <p className="text-lg font-bold text-primary">{listing.price}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      {listing.location}
                    </div>
                    <div className="flex items-center gap-4 text-sm mt-2">
                      <div className="flex items-center gap-1">
                        <Bed className="h-3 w-3" />
                        {listing.beds} bed
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="h-3 w-3" />
                        {listing.baths} bath
                      </div>
                      <div className="flex items-center gap-1">
                        <Square className="h-3 w-3" />
                        {listing.sqft} sqft
                      </div>
                    </div>
                  </div>
                </div>
                <Button
                  onClick={() => {
                    if (viewsRemaining === 0 && !adWatched) {
                      startAd()
                    } else {
                      viewListing(listing)
                    }
                  }}
                  className="w-full mt-3 bg-transparent"
                  variant="outline"
                >
                  {viewsRemaining === 0 && !adWatched ? (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Watch Ad to View Details (17s)
                    </>
                  ) : (
                    "View Details"
                  )}
                </Button>
              </div>
            ))}
          </div>

          {isWatchingAd && (
            <div className="space-y-3">
              <div className="bg-primary text-primary-foreground p-6 rounded-lg text-center">
                <div className="text-lg font-bold mb-2">PropertyPro Realty</div>
                <div className="text-sm">Find your dream home with our expert real estate agents</div>
                <div className="text-xs mt-2 opacity-75">Advertisement</div>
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

          {adWatched && (
            <div className="space-y-3">
              <div className="bg-secondary border p-3 rounded-lg">
                <p className="text-secondary-foreground text-sm font-medium">
                  ✓ Ad completed! You can now view 5 more property listings.
                </p>
              </div>
              <Button onClick={resetDemo} variant="outline" className="w-full bg-transparent">
                Reset Demo
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedListing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold">{selectedListing.title}</h2>
                <Button onClick={closeDetails} variant="ghost" size="sm">
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <img
                src={selectedListing.image || "/placeholder.svg"}
                alt={selectedListing.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />

              <div className="space-y-4">
                <div>
                  <p className="text-3xl font-bold text-primary mb-2">{selectedListing.price}</p>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4" />
                    {selectedListing.location}
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      {selectedListing.beds} bedrooms
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      {selectedListing.baths} bathrooms
                    </div>
                    <div className="flex items-center gap-1">
                      <Square className="h-4 w-4" />
                      {selectedListing.sqft} sqft
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground">{selectedListing.description}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Amenities</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedListing.amenities.map((amenity: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-primary rounded-full"></span>
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-2">Contact Information</h3>
                  <div className="space-y-2">
                    <p className="font-medium">{selectedListing.contact.agent}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4" />
                      {selectedListing.contact.phone}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4" />
                      {selectedListing.contact.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4" />
                      Available: {selectedListing.availableDate}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
