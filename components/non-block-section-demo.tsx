"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Eye, Search, Star, Play, CheckCircle, MapPin, Phone, Mail, Building2, Filter } from "lucide-react"

interface BusinessListing {
    id: string
    name: string
    title: string
    company: string
    email: string
    phone: string
    address: string
    rating: number
    category: string
    isRevealed: boolean
    description: string
    verified: boolean
}

const mockBusinesses: BusinessListing[] = [
    {
        id: "1",
        name: "John Smith",
        title: "CEO",
        company: "Acme Corporation",
        email: "john.smith@acme.com",
        phone: "+1 (555) 123-4567",
        address: "123 Ave,  New York, NY 10001",
        rating: 4.8,
        category: "Technology",
        isRevealed: false,
        description:
            "Leading technology solutions for enterprise clients. Specializing in cloud infrastructure and digital transformation.",
        verified: true,
    },
    {
        id: "2",
        name: "Sarah Johnson",
        title: "Marketing Director",
        company: "Global Solutions Inc",
        email: "sara@global.com",
        phone: "+1 (555) 987-6543",
        address: "456 Ln, Los Angeles, CA 90210",
        rating: 4.9,
        category: "Marketing",
        isRevealed: false,
        description: "Full-service marketing agency with expertise in digital campaigns and brand development.",
        verified: true,
    },
    {
        id: "3",
        name: "Michael Chen",
        title: "CTO",
        company: "TechStart Ventures",
        email: "mchen@techs.io",
        phone: "+1 (555) 456-7890",
        address: "789 Dr, San Francisco, CA 94105",
        rating: 4.7,
        category: "Startups",
        isRevealed: false,
        description: "Venture capital firm focused on early-stage technology startups and innovation.",
        verified: true,
    },
    {
        id: "4",
        name: "Emily Rodriguez",
        title: "Legal Counsel",
        company: "Rodriguez & Associates",
        email: "emily@rodlaw.com",
        phone: "+1 (555) 234-5678",
        address: "321 Plaza, Chicago, IL 60601",
        rating: 4.6,
        category: "Legal",
        isRevealed: false,
        description: "Corporate law firm specializing in business formation, contracts, and intellectual property.",
        verified: true,
    },
    {
        id: "5",
        name: "David Park",
        title: "Financial Advisor",
        company: "Park Financial Group",
        email: "david@parkfin.com",
        phone: "+1 (555) 345-6789",
        address: "654 St, Boston, MA 02101",
        rating: 4.8,
        category: "Finance",
        isRevealed: false,
        description: "Comprehensive financial planning and investment management for individuals and businesses.",
        verified: true,
    },
    {
        id: "6",
        name: "Lisa Thompson",
        title: "HR Director",
        company: "Talent Solutions Pro",
        email: "lisa@talsol.com",
        phone: "+1 (555) 567-8901",
        address: "987 Blvd, Austin, TX 78701",
        rating: 4.5,
        category: "Human Resources",
        isRevealed: false,
        description: "Strategic human resources consulting and talent acquisition services for growing companies.",
        verified: false,
    },
]

export interface FulltabsWidgetProps {
    widgetType?: string
}

export default function FulltabsWidget(props: FulltabsWidgetProps) {
    const [businesses, setBusinesses] = useState<BusinessListing[]>(mockBusinesses)
    const [showingAd, setShowingAd] = useState<string | null>(null)
    const [adProgress, setAdProgress] = useState(0)
    const [completedAds, setCompletedAds] = useState<Set<string>>(new Set())
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("All")

    const categories = ["All", "Technology", "Marketing", "Startups", "Legal", "Finance", "Human Resources"]

    const filteredBusinesses = businesses.filter((business) => {
        const matchesSearch =
            business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            business.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            business.category.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === "All" || business.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    const blurText = (text: string) => {
        return text.replace(/./g, "●")
    }

    const handleRevealClick = (businessId: string) => {
        if (completedAds.has(businessId)) {
            setBusinesses((prev) => prev.map((b) => (b.id === businessId ? { ...b, isRevealed: true } : b)))
            return
        }

        setShowingAd(businessId)
        setAdProgress(0)

        const interval = setInterval(() => {
            setAdProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval)
                    setShowingAd(null)
                    setCompletedAds((prev) => new Set([...prev, businessId]))
                    setBusinesses((prevBusinesses) =>
                        prevBusinesses.map((b) => (b.id === businessId ? { ...b, isRevealed: true } : b)),
                    )
                    return 100
                }
                return prev + 5
            })
        }, 100)
    }

    return (
        <div className="bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-100 dark:from-gray-900 dark:to-gray-800 w-full h-full p-4 overflow-y-auto">
            <div id="directory" className="py-2 px-4 halftone border w-full rounded-xl bg-background/95 backdrop-blur">
                <div className=" mx-auto">
                    <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                        {filteredBusinesses.map((business) => (
                            <Card key={business.id} className="relative flex flex-col overflow-auto hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-1 mb-1">
                                                <CardTitle className="text-base">{business.name}</CardTitle>
                                                {business.verified && <CheckCircle className="h-4 w-4 text-green-500" />}
                                            </div>
                                            <CardDescription className="mb-2">
                                                {business.title} at {business.company}
                                            </CardDescription>
                                            <p className="text-xs text-muted-foreground line-clamp-2">{business.description}</p>
                                        </div>
                                        <Badge variant="outline">{business.category}</Badge>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                        <span className="text-xs font-medium">{business.rating}</span>
                                        <span className="text-xs text-muted-foreground">(verified)</span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-1">
                                                <Mail className="h-3 w-3 text-muted-foreground" />
                                                <span className="text-xs font-medium">Email:</span>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <span className={`text-xs ${business.isRevealed ? "" : "font-mono tracking-wider"}`}>
                                                    {business.isRevealed ? business.email : blurText(business.email)}
                                                </span>
                                                {!business.isRevealed && (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleRevealClick(business.id)}
                                                        disabled={showingAd === business.id}
                                                        className="h-7 px-2 bg-zinc-400/20"
                                                    >
                                                        {completedAds.has(business.id) ? (
                                                            <>
                                                                <CheckCircle className="h-3 w-3 mr-1" />
                                                                Reveal
                                                            </>
                                                        ) : showingAd === business.id ? (
                                                            <>
                                                                <Play className="h-3 w-3 mr-1" />
                                                                Loading...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Eye className="h-3 w-3 mr-1" />
                                                                Reveal
                                                            </>
                                                        )}
                                                    </Button>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-1">
                                                <Phone className="h-3 w-3 text-muted-foreground" />
                                                <span className="text-xs font-medium">Phone:</span>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <span className={`text-xs ${business.isRevealed ? "" : "font-mono tracking-wider"}`}>
                                                    {business.isRevealed ? business.phone : blurText(business.phone)}
                                                </span>
                                                {!business.isRevealed && (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleRevealClick(business.id)}
                                                        disabled={showingAd === business.id}
                                                        className="h-7 px-2 bg-zinc-400/20"
                                                    >
                                                        {completedAds.has(business.id) ? (
                                                            <>
                                                                <CheckCircle className="h-3 w-3 mr-1" />
                                                                Reveal
                                                            </>
                                                        ) : showingAd === business.id ? (
                                                            <>
                                                                <Play className="h-3 w-3 mr-1" />
                                                                Loading...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Eye className="h-3 w-3 mr-1" />
                                                                Reveal
                                                            </>
                                                        )}
                                                    </Button>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-center space-x-1">
                                                <MapPin className="h-3 w-3 text-muted-foreground" />
                                                <span className="text-xs font-medium">Address:</span>
                                            </div>
                                            <div className="flex items-start justify-between gap-2">
                                                <span className={`text-xs flex-1 ${business.isRevealed ? "" : "font-mono tracking-wider"}`}>
                                                    {business.isRevealed ? business.address : blurText(business.address)}
                                                </span>
                                                {!business.isRevealed && (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleRevealClick(business.id)}
                                                        disabled={showingAd === business.id}
                                                        className="h-7 px-2 flex-shrink-0 text-xs bg-zinc-400/20"
                                                    >
                                                        {completedAds.has(business.id) ? (
                                                            <>
                                                                <CheckCircle className="h-3 w-3 mr-1" />
                                                                Reveal
                                                            </>
                                                        ) : showingAd === business.id ? (
                                                            <>
                                                                <Play className="h-3 w-3 mr-1" />
                                                                Loading...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Eye className="h-3 w-3 mr-1" />
                                                                Reveal
                                                            </>
                                                        )}
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {showingAd === business.id && (
                                        <div className="absolute inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center">
                                            <div className="text-center p-6 max-w-sm">
                                                <div className="mb-4">
                                                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg mx-auto mb-3 flex items-center justify-center">
                                                        <Play className="h-8 w-8 text-zinc-800/90" />
                                                    </div>
                                                    <h3 className="font-semibold mb-2">Rewarded Ads Content</h3>
                                                    <p className="text-xs text-muted-foreground mb-4">
                                                        Please wait while we load the contact information
                                                    </p>
                                                </div>
                                                <div className="space-y-2">
                                                    <Progress value={adProgress} className="w-full" />
                                                    <p className="text-xs text-muted-foreground">
                                                        {Math.ceil((100 - adProgress) / 5)} seconds remaining
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {filteredBusinesses.length === 0 && (
                        <div className="text-center py-12">
                            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No professionals found</h3>
                            <p className="text-muted-foreground">Try adjusting your search terms or category filter.</p>
                        </div>
                    )}
                </div>
            </div>

        </div>
    )
}
