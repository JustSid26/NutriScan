"use client";

import { Progress } from "@/components/ui/progress";
import { MealLog } from "@/types";

/** Props for the CalorieTracker component. */
interface CalorieTrackerProps {
  /** Array of logged meals for the day. */
  logs: MealLog[];
  /** Daily calorie target in kcal. */
  goal: number;
}

/**
 * CalorieTracker displays a progress bar for daily calorie consumption
 * and a summary row of macronutrient totals (protein, carbs, fats).
 */
export default function CalorieTracker({ logs, goal }: CalorieTrackerProps) {
  const totalCalories = logs.reduce((acc, log) => acc + log.calories, 0);
  const totalProtein = logs.reduce((acc, log) => acc + log.protein, 0);
  const totalCarbs = logs.reduce((acc, log) => acc + log.carbs, 0);
  const totalFats = logs.reduce((acc, log) => acc + log.fats, 0);
  const progressPercent = Math.min((totalCalories / goal) * 100, 100);

  return (
    <div className="glass p-6 rounded-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
      <div className="relative">
        <div className="flex justify-between mb-3">
          <span className="font-semibold text-lg">{totalCalories} kcal consumed</span>
          <span className="text-muted-foreground">{goal} kcal goal</span>
        </div>
        <Progress value={progressPercent} className="h-4" />

        <div className="grid grid-cols-3 gap-4 mt-6 text-center">
          <div className="bg-background/50 p-4 rounded-xl border border-border/50">
            <p className="text-sm text-muted-foreground mb-1">Protein</p>
            <p className="font-bold text-xl text-rose-500">{totalProtein}g</p>
          </div>
          <div className="bg-background/50 p-4 rounded-xl border border-border/50">
            <p className="text-sm text-muted-foreground mb-1">Carbs</p>
            <p className="font-bold text-xl text-blue-500">{totalCarbs}g</p>
          </div>
          <div className="bg-background/50 p-4 rounded-xl border border-border/50">
            <p className="text-sm text-muted-foreground mb-1">Fats</p>
            <p className="font-bold text-xl text-yellow-500">{totalFats}g</p>
          </div>
        </div>
      </div>
    </div>
  );
}
