import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

/** Props for the NutritionCard component. */
interface NutritionCardProps {
  /** Label displayed above the value (e.g. "Calories"). */
  title: string;
  /** Formatted value string (e.g. "450 kcal"). */
  value: string;
  /** Lucide icon rendered inside the card. */
  icon: ReactNode;
  /** Optional sub-label beneath the value. */
  subtitle?: string;
  /** Tailwind text-color class applied to the icon container. */
  colorClass?: string;
}

/**
 * NutritionCard renders a single macro-nutrient or calorie metric
 * with an icon, value, and optional subtitle inside a glass card.
 */
export default function NutritionCard({ title, value, icon, subtitle, colorClass = "text-primary" }: NutritionCardProps) {
  return (
    <Card className="glass hover:-translate-y-1 transition-transform duration-300">
      <CardContent className="p-6 flex items-center gap-4">
        <div className={`p-3 rounded-full bg-muted/50 ${colorClass}`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold">{value}</h3>
          {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
