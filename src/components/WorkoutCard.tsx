import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WorkoutDay } from "@/types";
import { Clock, Dumbbell } from "lucide-react";

/** Props for the WorkoutCard component. */
interface WorkoutCardProps {
  /** The workout data for a single day. */
  dayData: WorkoutDay;
  /** Whether this card represents the current day of the week. */
  isToday?: boolean;
}

/**
 * WorkoutCard displays a single day's workout details including
 * the muscle group, exercise list, and duration. Rest days are
 * shown in a muted style.
 */
export default function WorkoutCard({ dayData, isToday }: WorkoutCardProps) {
  if (dayData.isRest) {
    return (
      <Card className={`opacity-70 min-h-[220px] bg-muted/30 ${isToday ? "border-primary" : "border-transparent"}`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-xl flex justify-between items-center">
            {dayData.day}
            {isToday && <Badge variant="secondary">Today</Badge>}
          </CardTitle>
          <Badge variant="outline" className="w-fit opacity-70">Rest Day</Badge>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm italic">Focus on recovery today.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`glass min-h-[220px] hover:shadow-lg transition-shadow duration-300 ${isToday ? "ring-2 ring-primary border-primary" : ""}`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl flex justify-between items-center">
          {dayData.day}
          {isToday && <Badge className="bg-primary text-primary-foreground">Today</Badge>}
        </CardTitle>
        <div className="flex gap-2 items-center flex-wrap mt-1">
          <Badge variant="outline" className="flex gap-1 items-center bg-primary/5 text-primary border-primary/20">
            <Dumbbell className="w-3 h-3" />
            {dayData.muscleGroup}
          </Badge>
          <Badge variant="outline" className="flex gap-1 items-center text-muted-foreground">
            <Clock className="w-3 h-3" />
            {dayData.duration} min
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 mt-2">
          {dayData.exercises.map((exercise, idx) => (
            <li key={idx} className="text-sm flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              <span className="text-foreground">{exercise}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
