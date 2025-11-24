import { RecipeBrowserDemo } from "@/components/recipe-browser-demo"

export default function Page() {
  return (
    <main className="min-h-screen bg-muted p-4 md:p-8 lg:p-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-foreground md:text-3xl" style={{ fontFamily: "var(--font-serif)" }}>
            Rewarded Ad Demo
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Experience how rewarded video ads unlock premium content</p>
        </div>
        <RecipeBrowserDemo />
      </div>
    </main>
  )
}
