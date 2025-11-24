"use client"

import Image from "next/image"
import { Clock, Users, ChefHat, Printer, Share2, Bookmark, Play, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface RecipePageProps {
  isUnlocked: boolean
  onWatchAd: () => void
}

export function RecipePage({ isUnlocked, onWatchAd }: RecipePageProps) {
  return (
    <div className="min-h-[500] bg-background">
      {/* Site Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <ChefHat className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground" style={{ fontFamily: "var(--font-serif)" }}>
              TastyRecipes
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#" className="hover:text-foreground">
              Recipes
            </a>
            <a href="#" className="hover:text-foreground">
              Meal Plans
            </a>
            <a href="#" className="hover:text-foreground">
              Videos
            </a>
            <a href="#" className="hover:text-foreground">
              About
            </a>
          </nav>
          <Button variant="outline" size="sm">
            Sign In
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <article className="mx-auto max-w-4xl px-4 py-8">
        {/* Recipe Header */}
        <div className="mb-8">
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge variant="secondary">Italian</Badge>
            <Badge variant="secondary">Pasta</Badge>
            <Badge variant="secondary">30 Min</Badge>
          </div>
          <h1
            className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Creamy Tuscan Garlic Chicken Pasta
          </h1>
          <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
            A rich and indulgent pasta dish featuring tender chicken breast, sun-dried tomatoes, fresh spinach, and a
            luxurious garlic parmesan cream sauce. Perfect for a cozy dinner.
          </p>

          {/* Meta info */}
          <div className="mb-6 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>35 mins</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>4 servings</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="h-4 w-4 fill-primary text-primary" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-1">(2,847 reviews)</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Bookmark className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mb-8 aspect-video overflow-hidden rounded-xl">
          <Image
            src="/creamy-tuscan-garlic-chicken-pasta-with-parmesan-a.jpg"
            alt="Creamy Tuscan Garlic Chicken Pasta"
            fill
            className="object-cover"
          />
        </div>

        {/* Two Column Layout */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Ingredients Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <h2 className="mb-4 text-xl font-bold text-foreground" style={{ fontFamily: "var(--font-serif)" }}>
                Ingredients
              </h2>

              <div className="relative min-h-[300px]">
                {/* Visible ingredients (names only) */}
                <ul className="space-y-3">
                  {ingredients.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-foreground">
                      <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                      <span>
                        {isUnlocked ? (
                          <span className="font-medium text-primary">{item.amount}</span>
                        ) : (
                          <span className="rounded bg-muted px-2 py-0.5 text-muted-foreground">???</span>
                        )}{" "}
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Locked Overlay / CTA */}
                {!isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="mx-2 rounded-xl border border-border bg-card p-6 text-center shadow-lg">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Lock className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="mb-2 font-semibold text-foreground">Unlock Full Recipe</h3>
                      <p className="mb-4 text-sm text-muted-foreground">
                        Watch a short 15-second ad to reveal exact ingredient amounts
                      </p>
                      <Button onClick={onWatchAd} className="w-full gap-2">
                        <Play className="h-4 w-4" />
                        Watch Ad to Unlock
                      </Button>
                      <p className="mt-2 text-xs text-muted-foreground">Support free recipes by watching ads</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Instructions Section */}
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-xl font-bold text-foreground" style={{ fontFamily: "var(--font-serif)" }}>
              Instructions
            </h2>

            <ol className="space-y-6">
              {instructions.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-foreground leading-relaxed">{step.text}</p>
                    {step.image && (
                      <div className="relative mt-3 aspect-video overflow-hidden rounded-lg">
                        <Image
                          src={step.image || "/placeholder.svg"}
                          alt={`Step ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {/* Tips Section */}
            <div className="mt-8 rounded-xl bg-secondary p-6">
              <h3 className="mb-3 font-semibold text-secondary-foreground">Chef's Tips</h3>
              <ul className="space-y-2 text-sm text-secondary-foreground/80">
                <li>• For extra crispy chicken, pat it dry with paper towels before seasoning.</li>
                <li>• Use freshly grated parmesan for the best flavor and creamiest sauce.</li>
                <li>• Add a splash of pasta water to loosen the sauce if needed.</li>
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Site Footer */}
      <footer className="mt-12 border-t border-border bg-muted py-8">
        <div className="mx-auto max-w-4xl px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 TastyRecipes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

const ingredients = [
  { amount: "1 lb", name: "penne pasta" },
  { amount: "1.5 lbs", name: "chicken breast, sliced" },
  { amount: "1 cup", name: "heavy cream" },
  { amount: "½ cup", name: "chicken broth" },
  { amount: "1 cup", name: "parmesan cheese, grated" },
  { amount: "½ cup", name: "sun-dried tomatoes, chopped" },
  { amount: "3 cups", name: "fresh spinach" },
  { amount: "4 cloves", name: "garlic, minced" },
  { amount: "2 tbsp", name: "olive oil" },
  { amount: "1 tsp", name: "Italian seasoning" },
  { amount: "½ tsp", name: "red pepper flakes" },
  { amount: "to taste", name: "salt and black pepper" },
]

const instructions = [
  {
    text: "Cook the penne pasta according to package directions until al dente. Reserve 1 cup of pasta water before draining. Set the pasta aside.",
    image: "/boiling-pasta-in-pot-cooking-process.jpg",
  },
  {
    text: "Season the sliced chicken breast with Italian seasoning, salt, and pepper. Heat olive oil in a large skillet over medium-high heat. Cook the chicken for 5-7 minutes per side until golden brown and cooked through. Remove and set aside.",
    image: "/seasoned-chicken-cooking-in-skillet-golden-brown.jpg",
  },
  {
    text: "In the same skillet, add the minced garlic and sauté for 30 seconds until fragrant. Add the sun-dried tomatoes and cook for another minute.",
    image: null,
  },
  {
    text: "Pour in the heavy cream and chicken broth. Bring to a simmer and let it reduce slightly for 2-3 minutes, stirring occasionally.",
    image: "/creamy-sauce-simmering-in-pan.jpg",
  },
  {
    text: "Stir in the grated parmesan cheese until melted and the sauce is smooth. Add the fresh spinach and stir until wilted.",
    image: null,
  },
  {
    text: "Return the cooked chicken to the skillet. Add the cooked pasta and toss everything together until well coated. Add pasta water if the sauce is too thick.",
    image: "/finished-creamy-tuscan-pasta-with-chicken-being-to.jpg",
  },
  {
    text: "Serve immediately, garnished with extra parmesan and a sprinkle of red pepper flakes. Enjoy!",
    image: null,
  },
]
