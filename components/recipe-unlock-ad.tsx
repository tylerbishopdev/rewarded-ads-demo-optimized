"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ChefHat, Play, Lock, Unlock, Clock, Users } from "lucide-react"

export function RecipeUnlockAd() {
  const [adWatched, setAdWatched] = useState(false)
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [unlockedRecipes, setUnlockedRecipes] = useState<number[]>([])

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

  const unlockRecipe = (recipeId: number) => {
    if (adWatched && !unlockedRecipes.includes(recipeId)) {
      setUnlockedRecipes((prev) => [...prev, recipeId])
    }
  }

  const resetDemo = () => {
    setUnlockedRecipes([])
    setAdWatched(false)
    setAdProgress(0)
  }

  const recipes = [
    {
      id: 1,
      title: "Grandma's Secret Chocolate Cake",
      difficulty: "Intermediate",
      time: "2 hours",
      serves: 8,
      image: "/chocolate-cake-slice.png",
      preview: "Rich, moist chocolate cake with a secret ingredient that makes it irresistible...",
      ingredients: [
        "2 cups all-purpose flour",
        "2 cups sugar",
        "3/4 cup cocoa powder",
        "2 tsp baking soda",
        "1 cup buttermilk",
        "1/2 cup vegetable oil",
        "2 large eggs",
        "1 cup hot coffee (the secret!)",
        "1 tsp vanilla extract",
      ],
      instructions: [
        "Preheat oven to 350°F (175°C). Grease two 9-inch round pans.",
        "Mix dry ingredients in a large bowl.",
        "Combine wet ingredients in another bowl.",
        "Gradually add wet to dry ingredients, mixing until smooth.",
        "Slowly stir in hot coffee (batter will be thin).",
        "Divide between pans and bake 30-35 minutes.",
        "Cool completely before frosting.",
      ],
    },
    {
      id: 2,
      title: "Authentic Italian Carbonara",
      difficulty: "Easy",
      time: "20 minutes",
      serves: 4,
      image: "/pasta-carbonara.png",
      preview: "Traditional Roman pasta dish with eggs, cheese, and pancetta...",
      ingredients: [
        "400g spaghetti",
        "200g guanciale or pancetta",
        "4 large egg yolks",
        "1 whole egg",
        "100g Pecorino Romano cheese",
        "Black pepper",
        "Salt for pasta water",
      ],
      instructions: [
        "Boil salted water and cook spaghetti until al dente.",
        "Cut guanciale into small cubes and cook until crispy.",
        "Whisk eggs with grated cheese and black pepper.",
        "Reserve pasta water, then drain pasta.",
        "Toss hot pasta with guanciale and fat.",
        "Remove from heat, add egg mixture, toss quickly.",
        "Add pasta water if needed for creaminess.",
      ],
    },
  ]

  return (
    <Card className="w-full h-full border-none rounded-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ChefHat className="h-5 w-5" />
          Premium Recipe Collection
        </CardTitle>
        <CardDescription>Unlock exclusive recipes - Watch ad to reveal full instructions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
          {recipes.map((recipe) => {
            const isUnlocked = unlockedRecipes.includes(recipe.id)

            return (
              <div key={recipe.id} className="border rounded-lg overflow-hidden">
                <div className="flex gap-4 p-4">
                  <img
                    src={recipe.image || "/placeholder.svg"}
                    alt={recipe.title}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{recipe.title}</h3>
                      {isUnlocked ? (
                        <Unlock className="h-4 w-4" />
                      ) : (
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <Badge variant="outline">{recipe.difficulty}</Badge>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {recipe.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        Serves {recipe.serves}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {isUnlocked ? "Full recipe unlocked!" : recipe.preview}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Ingredients:</h4>
                    <ul className="text-sm space-y-1">
                      {recipe.ingredients.map((ingredient, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-primary rounded-full"></span>
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {isUnlocked ? (
                    <div>
                      <h4 className="font-semibold mb-2">Instructions:</h4>
                      <ol className="text-sm space-y-2">
                        {recipe.instructions.map((step, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span className="flex-shrink-0 w-5 h-5 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center">
                              {idx + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : (
                    <div className="bg-muted p-4 rounded-lg text-center">
                      <Lock className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-3">
                        Watch an ad to unlock the full cooking instructions
                      </p>
                      <Button onClick={startAd} variant="outline" size="sm" disabled={isWatchingAd}>
                        <Play className="h-4 w-4 mr-2" />
                        {isWatchingAd ? "Watching Ad..." : "Watch Ad to Unlock (17s)"}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {isWatchingAd && (
          <div className="space-y-3">
            <div className="bg-primary text-primary-foreground p-6 rounded-lg text-center">
              <div className="text-lg font-bold mb-2">KitchenMaster Pro</div>
              <div className="text-sm">Professional cookware and kitchen appliances for home chefs</div>
              <div className="text-xs mt-2 opacity-75">Advertisement</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Unlocking recipes...</span>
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
                ✓ Ad completed! Click "Unlock Full Recipe" on any recipe above to reveal the cooking instructions.
              </p>
            </div>
            <Button onClick={resetDemo} variant="outline" className="w-full bg-transparent">
              Reset Demo
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
