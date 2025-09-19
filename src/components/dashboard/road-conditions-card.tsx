import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Construction, AlertTriangle } from 'lucide-react';

export function RoadConditionsCard() {
  const conditions = [
    {
      icon: <Zap className="w-5 h-5 text-primary" />,
      text: 'Slippery roads reported on I-5 North',
    },
    {
      icon: <Construction className="w-5 h-5 text-accent" />,
      text: 'Construction on Main St until 5 PM',
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-destructive" />,
      text: 'Accident on Elm St, expect delays',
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
          <path d="M4 15.5A3.5 3.5 0 0 1 7.5 12a3.5 3.5 0 0 1 3.5 3.5v0a3.5 3.5 0 0 1-3.5 3.5A3.5 3.5 0 0 1 4 15.5z"></path>
          <path d="M15 12a3.5 3.5 0 0 1 3.5-3.5A3.5 3.5 0 0 1 22 12v0a3.5 3.5 0 0 1-3.5 3.5A3.5 3.5 0 0 1 15 12z"></path>
          <path d="M7.5 12v-3a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3"></path>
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
