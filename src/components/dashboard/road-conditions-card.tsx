import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Construction, TrafficCone, Route } from 'lucide-react';

export function RoadConditionsCard() {
  const conditions = [
    {
      icon: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
      text: 'Wet roads reported on I-95 North',
    },
    {
      icon: <Construction className="w-5 h-5 text-accent" />,
      text: 'Construction on Elm Street until 5 PM',
    },
    {
      icon: <TrafficCone className="w-5 h-5 text-destructive" />,
      text: 'Accident on Main Street, expect delays',
    },
  ];

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Road Conditions</CardTitle>
        <Route className="h-6 w-6 text-accent" />
      </CardHeader>
      <CardContent>
        <ul className="space-y-4 pt-4">
          {conditions.map((condition, index) => (
            <li key={index} className="flex items-start gap-4">
              <span className="flex-shrink-0">{condition.icon}</span>
              <p className="text-sm text-muted-foreground">{condition.text}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
