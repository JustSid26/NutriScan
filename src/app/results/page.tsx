"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import NutritionCard from "@/components/NutritionCard";
import MacroChart from "@/components/MacroChart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NutritionResult } from "@/types";
import { ArrowLeft, Flame, Beef, Wheat, Droplet, Activity, Save, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * ResultsPage displays the nutritional breakdown of an analyzed meal,
 * including macro cards, a donut chart, health insights, and actions
 * to save the meal or scan another.
 */
export default function ResultsPage() {
  const [result, setResult] = useState<NutritionResult | null>(null);
  const router = useRouter();

  useEffect(() => {
    const data = sessionStorage.getItem('lastAnalysis');
    if (data) {
      setResult(JSON.parse(data));
    }
  }, []);

  /**
   * Saves the current meal analysis to Firestore and navigates to the tracker.
   */
  const handleSave = () => {
    // TODO: Save to Firestore under the authenticated user's ID
    router.push('/tracker');
  };

  if (!result) {
    return (
      <>
        <Navbar />
        <main className="container mx-auto px-4 py-12 text-center">
          <p className="mb-4 text-muted-foreground">No meal analysis found. Analyze a meal first.</p>
          <Link href="/">
            <Button variant="outline">Go Back</Button>
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Link>

        {/* Header with meal name and action buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h1 className="text-4xl font-bold">{result.mealName}</h1>
          <div className="flex gap-3 w-full sm:w-auto">
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 flex-1 sm:flex-none">
              <Save className="w-4 h-4 mr-2" /> Log This Meal
            </Button>
            <Link href="/" className="flex-1 sm:flex-none">
              <Button variant="outline" className="w-full">
                <RotateCcw className="w-4 h-4 mr-2" /> Scan Another
              </Button>
            </Link>
          </div>
        </div>

        {/* 5 stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <NutritionCard title="Calories" value={`${result.calories} kcal`} icon={<Flame className="w-6 h-6" />} colorClass="text-orange-500" />
          <NutritionCard title="Protein" value={`${result.protein}g`} icon={<Beef className="w-6 h-6" />} colorClass="text-rose-500" />
          <NutritionCard title="Carbs" value={`${result.carbs}g`} icon={<Wheat className="w-6 h-6" />} colorClass="text-blue-500" />
          <NutritionCard title="Fats" value={`${result.fats}g`} icon={<Droplet className="w-6 h-6" />} colorClass="text-yellow-500" />
          <NutritionCard title="Fiber" value={`${result.fiber}g`} icon={<Activity className="w-6 h-6" />} colorClass="text-green-500" />
        </div>

        {/* Macro donut chart + Health insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="glass md:col-span-1 border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Macro Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <MacroChart protein={result.protein} carbs={result.carbs} fats={result.fats} />
            </CardContent>
          </Card>

          <Card className="glass md:col-span-2 border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Health Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mt-2">
                {result.insights.map((insight, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-accent/30 border border-border/50">
                    <div
                      className={`mt-1.5 flex-shrink-0 w-3 h-3 rounded-full ${
                        insight.level === 'green' ? 'bg-green-500' :
                        insight.level === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      aria-label={`${insight.level} indicator`}
                    />
                    <p className="text-foreground leading-relaxed">{insight.text}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
