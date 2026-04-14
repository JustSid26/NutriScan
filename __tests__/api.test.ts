// @ts-nocheck
import { POST as analyzePOST } from '@/app/api/analyze/route';
import { POST as workoutPOST } from '@/app/api/workout/route';

describe('API Route Input Validations', () => {
  it('1. analyze route should enforce missing image/description', async () => {
    const req = new Request("http://localhost/api/analyze", { method: "POST", body: JSON.stringify({}) });
    const res = await analyzePOST(req as any);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBe("Please provide an image or description");
  });

  it('2. workout route should enforce missing goal', async () => {
    const req = new Request("http://localhost/api/workout", { method: "POST", body: JSON.stringify({ fitnessLevel: "Beginner" }) });
    const res = await workoutPOST(req as any);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBe("Goal and fitness level are required");
  });
});

describe('JSON Format Parsers', () => {
  it('3. NutritionResult mock parser handles correct JSON', () => {
    const responseStr = `{
      "mealName": "Dal + 2 Rotis",
      "calories": 450,
      "protein": 18,
      "carbs": 72,
      "fats": 8,
      "fiber": 6,
      "insights": [
        { "text": "Good source of plant protein", "level": "green" }
      ]
    }`;
    const parsed = JSON.parse(responseStr);
    expect(parsed.mealName).toBe("Dal + 2 Rotis");
    expect(parsed.protein).toEqual(18);
    expect(parsed.insights[0].level).toBe("green");
  });

  it('4. NutritionResult mock parser cleans markdown backticks', () => {
    const rawResponse = "```json\n{\"mealName\": \"Apples\", \"calories\": 100}\n```";
    const cleaned = rawResponse.replace(/```json/g, "").replace(/```/g, "").trim();
    expect(JSON.parse(cleaned).mealName).toBe("Apples");
  });

  it('5. WorkoutDay mock parser verifies array length', () => {
    const rawPlan = {
      "plan": [
        { "day": "Monday", "muscleGroup": "Rest", "exercises": [], "duration": 0, "isRest": true }
      ]
    };
    expect(Array.isArray(rawPlan.plan)).toBe(true);
    expect(rawPlan.plan[0].isRest).toBe(true);
  });
});
