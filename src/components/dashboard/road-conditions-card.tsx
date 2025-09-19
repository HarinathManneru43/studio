import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Biohazard, Satellite } from 'lucide-react';

export function RoadConditionsCard() {
  const conditions = [
    {
      icon: <Biohazard className="w-5 h-5 text-destructive" />,
      text: 'Asteroid field detected in Sector 7-G',
    },
    {
      icon: <Satellite className="w-5 h-5 text-accent" />,
      text: 'Trade lane established to Kepler-186f',
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
      text: 'Solar flare warning for the Alpha Centauri system',
    },
  ];

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Sector Conditions</CardTitle>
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
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
           <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
           <path d="M12 12v4" />
           <path d="M12 22v-4" />
           <path d="m17 17-2-2" />
           <path d="M7 7l2 2" />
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
