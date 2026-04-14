"use client";

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Camera, Image as ImageIcon, Loader2, Sparkles, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

/**
 * MealUpload component handles both image-based and text-based meal input.
 * Sends data to /api/analyze and redirects to /results on success.
 */
export default function MealUpload() {
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  /**
   * Converts an uploaded image file to a base64 data-URL and stores it in state.
   */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setImagePreview(result);
      setImageBase64(result);
    };
    reader.readAsDataURL(file);
  };

  /**
   * Clears the currently selected image from state.
   */
  const clearImage = () => {
    setImagePreview(null);
    setImageBase64(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  /**
   * Submits the meal (image or text) to the analyze API and navigates to results.
   */
  const handleAnalyze = async () => {
    if (!description.trim() && !imageBase64) return;
    setLoading(true);
    setError(null);
    try {
      const payload: Record<string, string> = {};
      if (imageBase64) payload.image = imageBase64;
      if (description.trim()) payload.description = description.trim();

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        sessionStorage.setItem('lastAnalysis', JSON.stringify(data));
        router.push('/results');
      } else {
        const errBody = await res.json().catch(() => null);
        setError(errBody?.details || errBody?.error || "Analysis failed. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection.");
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Image upload card */}
      <Card className="glass group hover:border-primary/50 transition-colors duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary group-hover:animate-bounce" />
            Scan Photo
          </CardTitle>
          <CardDescription>Take a picture of your meal for instant analysis.</CardDescription>
        </CardHeader>
        <CardContent>
          {imagePreview ? (
            <div className="relative rounded-lg overflow-hidden border border-border/50">
              <img src={imagePreview} alt="Preview of the uploaded meal" className="w-full h-[200px] object-cover" />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8 rounded-full"
                onClick={clearImage}
                aria-label="Remove uploaded image"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[200px] border-2 border-dashed border-border/50 rounded-lg bg-muted/20">
              <ImageIcon className="w-12 h-12 text-muted-foreground mb-4" />
              <Label htmlFor="meal-image-upload" className="cursor-pointer">
                <Button variant="outline" className="relative overflow-hidden group/btn pointer-events-none">
                  <span className="relative z-10">Upload Image</span>
                  <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                </Button>
              </Label>
              <input
                ref={fileInputRef}
                id="meal-image-upload"
                type="file"
                className="sr-only"
                accept="image/*"
                onChange={handleImageUpload}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Text description card */}
      <Card className="glass group hover:border-primary/50 transition-colors duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Describe Meal
          </CardTitle>
          <CardDescription>Type what you ate or drank.</CardDescription>
        </CardHeader>
        <CardContent>
          <Label htmlFor="meal-description" className="sr-only">Meal description</Label>
          <Textarea
            id="meal-description"
            placeholder="e.g. A bowl of oatmeal with blueberries and a tablespoon of honey..."
            className="min-h-[160px] resize-none bg-background/50 focus:bg-background transition-colors"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          {error && (
            <p className="text-sm text-destructive w-full text-center" role="alert">{error}</p>
          )}
          <Button
            className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
            onClick={handleAnalyze}
            disabled={(!description.trim() && !imageBase64) || loading}
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
            {loading ? "Analyzing..." : "Analyze Meal"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
