import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun } from 'lucide-react';

export function WeatherCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Weather</CardTitle>
        <Sun className="w-5 h-5 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">75°F</div>
        <p className="text-xs text-muted-foreground">
          Sunny & Clear
        </p>
      </CardContent>
    </Card>
  );
}
