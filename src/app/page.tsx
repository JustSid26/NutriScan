import Navbar from "@/components/Navbar";
import MealUpload from "@/components/MealUpload";

/**
 * Home page component acting as the primary landing page for NutriScan.
 * Displays a hero section and the MealUpload component for meal analysis.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center relative">
        {/* Background ambient glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="text-center max-w-3xl mb-12 animate-in slide-in-from-bottom-6 fade-in duration-700">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Know What You <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">Eat</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Scan your meal, track your calories, crush your goals. Powered by AI and driven by your ambition.
          </p>
        </div>

        <MealUpload />
      </main>
    </>
  );
}
