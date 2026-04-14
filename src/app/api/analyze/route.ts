import { NextRequest, NextResponse } from "next/server";
import { getGemini } from "@/lib/gemini";
import { NutritionResult } from "@/types";

/**
 * POST /api/analyze
 * Accepts { image: base64string } OR { description: string }
 * and returns a NutritionResult JSON object with macro data and health insights.
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    const { image, description } = body as { image?: string; description?: string };

    if (!image && !description) {
      return NextResponse.json(
        { error: "Please provide an image or description" },
        { status: 400 }
      );
    }

    // Sanitize text input
    const sanitizedDescription = description
      ? description.replace(/[<>]/g, '').trim().slice(0, 2000)
      : '';

    const genAI = getGemini();
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: { responseMimeType: "application/json" },
    });

    const prompt = `Analyze this meal and provide the nutritional breakdown and health insights.
Respond strictly with valid JSON using this format:
{
  "mealName": "string",
  "calories": number,
  "protein": number,
  "carbs": number,
  "fats": number,
  "fiber": number,
  "insights": [
    { "text": "string (bullet point)", "level": "green" | "yellow" | "red" }
  ]
}
Provide strictly 3 insights. Treat "green" as positive, "yellow" as neutral/warning, "red" as negative.
${sanitizedDescription ? "Description of meal: " + sanitizedDescription : ""}`;

    let result;
    if (image) {
      const base64Data = image.includes(',') ? image.split(',')[1] : image;
      const mimeType = image.includes(';')
        ? image.split(';')[0].split(':')[1]
        : "image/jpeg";

      const imageParts = [{
        inlineData: { data: base64Data, mimeType },
      }];
      result = await model.generateContent([prompt, ...imageParts]);
    } else {
      result = await model.generateContent(prompt);
    }

    const responseText = result.response.text();
    const jsonStr = responseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const parsedData: NutritionResult = JSON.parse(jsonStr);

    return NextResponse.json(parsedData, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: "Failed to analyze meal. Please try again.", details: message },
      { status: 500 }
    );
  }
}
