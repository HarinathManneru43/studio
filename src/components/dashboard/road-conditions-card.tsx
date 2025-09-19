import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Construction, TrafficCone } from 'lucide-react';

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
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-accent"
        >
          <path d="M5.5 14.5A3.5 3.5 0 0 1 9 11h6a3.5 3.5 0 0 1 0 7h-6a3.5 3.5 0 0 1-3.5-3.5V5" />
          <path d="M5.5 5V3.5A1.5 1.5 0 0 1 7 2h1" />
        </svg>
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
