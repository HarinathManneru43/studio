import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Construction, Route } from 'lucide-react';

export function RoadConditionsCard() {
  const conditions = [
    {
      icon: <AlertTriangle className="w-4 h-4 text-yellow-400" />,
      text: 'Wet roads reported',
    },
    {
      icon: <Construction className="w-4 h-4 text-primary" />,
      text: 'Construction on Elm St',
    },
  ];

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Road Conditions</CardTitle>
        <Route className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 pt-2">
          {conditions.map((condition, index) => (
            <li key={index} className="flex items-center gap-3">
              <span className="flex-shrink-0">{condition.icon}</span>
              <p className="text-xs text-muted-foreground">{condition.text}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
