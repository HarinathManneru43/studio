import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Route } from 'lucide-react';

export function RoadConditionsCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Road Conditions</CardTitle>
        <Route className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">Dry</div>
        <p className="text-xs text-muted-foreground">
          Clear roads ahead
        </p>
      </CardContent>
    </Card>
  );
}
