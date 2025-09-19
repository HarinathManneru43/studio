import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Wind, CloudRain } from 'lucide-react';

export function WeatherCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Weather</CardTitle>
        <Sun className="w-5 h-5 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">72°F</div>
        <p className="text-xs text-muted-foreground">
          Partly cloudy
        </p>
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Wind className="w-3 h-3 text-muted-foreground" />
              <span>Wind</span>
            </div>
            <span className="font-medium">10 mph</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <CloudRain className="w-3 h-3 text-muted-foreground" />
              <span>Precip.</span>
            </div>
            <span className="font-medium">20%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
