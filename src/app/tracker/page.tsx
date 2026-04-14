"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import CalorieTracker from "@/components/CalorieTracker";
import { Button } from "@/components/ui/button";
import { Trash2, Plus } from "lucide-react";
import { MealLog } from "@/types";

/** Sample mock data — will be replaced with Firestore reads in production. */
const mockLogs: MealLog[] = [
  { id: '1', mealName: 'Avocado Toast', calories: 350, protein: 10, carbs: 40, fats: 15, timestamp: new Date(), userId: '1' },
  { id: '2', mealName: 'Chicken Salad', calories: 450, protein: 45, carbs: 10, fats: 20, timestamp: new Date(), userId: '1' },
];

/**
 * TrackerPage shows the user's daily calorie budget, macro breakdown,
 * and a list of logged meals with the ability to delete entries.
 */
export default function TrackerPage() {
  const [logs, setLogs] = useState<MealLog[]>(mockLogs);
  const CALORIE_GOAL = 2000;

  /**
   * Removes a meal log entry by its ID.
   */
  const handleDelete = (id: string) => {
    setLogs(logs.filter(log => log.id !== id));
  };

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Today&apos;s Tracker</h1>
        </div>

        {/* Calorie goal progress and macro summary */}
        <div className="mb-8">
          <CalorieTracker logs={logs} goal={CALORIE_GOAL} />
        </div>

        {/* Logs List */}
        <div>
          <h2 className="text-xl font-bold mb-4">Logged Meals</h2>

          {logs.length === 0 ? (
            <div className="text-center p-8 text-muted-foreground border-2 border-dashed border-border/50 rounded-xl">
              No meals logged today.
            </div>
          ) : (
            <div className="space-y-3">
              {logs.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-4 glass rounded-xl group hover:border-primary/30 transition-colors">
                  <div>
                    <h3 className="font-semibold text-lg">{log.mealName}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {log.calories} kcal
                      <span className="mx-2 text-border">|</span>
                      {log.protein}g P
                      <span className="mx-2 text-border">|</span>
                      {log.carbs}g C
                      <span className="mx-2 text-border">|</span>
                      {log.fats}g F
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                    onClick={() => handleDelete(log.id)}
                    aria-label={`Delete ${log.mealName}`}
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Floating action button */}
        <Button
          className="fixed bottom-8 right-8 h-14 w-14 rounded-full shadow-2xl shadow-primary/40 bg-primary hover:bg-primary/90 text-primary-foreground hover:scale-105 transition-transform"
          aria-label="Add a meal"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </main>
    </>
  );
}
