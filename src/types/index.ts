/** Represents a single health insight with a traffic-light severity level. */
export interface Insight {
  /** Descriptive text for the insight. */
  text: string;
  /** Severity: green = positive, yellow = neutral/warning, red = negative. */
  level: 'green' | 'yellow' | 'red';
}

/** The full nutritional analysis result for a single meal. */
export interface NutritionResult {
  /** Display name of the detected meal. */
  mealName: string;
  /** Total estimated calories in kcal. */
  calories: number;
  /** Protein in grams. */
  protein: number;
  /** Carbohydrates in grams. */
  carbs: number;
  /** Fats in grams. */
  fats: number;
  /** Dietary fiber in grams. */
  fiber: number;
  /** Array of health insights about the meal. */
  insights: Insight[];
}

/** A logged meal entry stored in Firestore. */
export interface MealLog {
  /** Unique Firestore document ID. */
  id: string;
  /** Name of the logged meal. */
  mealName: string;
  /** Calories in kcal. */
  calories: number;
  /** Protein in grams. */
  protein: number;
  /** Carbohydrates in grams. */
  carbs: number;
  /** Fats in grams. */
  fats: number;
  /** When the meal was logged. */
  timestamp: Date;
  /** Firebase Auth UID of the owner. */
  userId: string;
}

/** A single day in a 7-day workout schedule. */
export interface WorkoutDay {
  /** Day of the week (e.g. "Monday"). */
  day: string;
  /** Target muscle group (e.g. "Chest & Triceps"), or "Rest". */
  muscleGroup: string;
  /** List of exercises with sets/reps (e.g. "Bench Press 3x10"). */
  exercises: string[];
  /** Estimated workout duration in minutes. */
  duration: number;
  /** Whether this is a rest day. */
  isRest: boolean;
}
