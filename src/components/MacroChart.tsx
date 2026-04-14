"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

/** Props for the MacroChart donut chart component. */
interface MacroChartProps {
  /** Grams of protein. */
  protein: number;
  /** Grams of carbohydrates. */
  carbs: number;
  /** Grams of fats. */
  fats: number;
}

/**
 * MacroChart renders a donut (ring) chart showing the macro-nutrient
 * breakdown using Recharts. Protein, Carbs, and Fats each get a
 * distinct color slice.
 */
export default function MacroChart({ protein, carbs, fats }: MacroChartProps) {
  const data = [
    { name: 'Protein', value: protein, color: '#f43f5e' },
    { name: 'Carbs', value: carbs, color: '#3b82f6' },
    { name: 'Fats', value: fats, color: '#eab308' },
  ];

  return (
    <div className="h-[300px] w-full" role="img" aria-label="Macro nutrient breakdown chart">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <RechartsTooltip
            contentStyle={{ borderRadius: '8px', border: 'none', backgroundColor: 'var(--popover)', color: 'var(--popover-foreground)' }}
            itemStyle={{ color: 'var(--popover-foreground)' }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
