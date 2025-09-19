import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Wind, Droplets } from 'lucide-react';

export function WeatherCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Weather</CardTitle>
        <Sun className="w-6 h-6 text-accent" />
      </CardHeader>
      <CardContent>
        <div className="text-5xl font-bold">72°F</div>
        <p className="text-xs text-muted-foreground">
          Sunny with a slight breeze
        </p>
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Wind className="w-4 h-4 text-muted-foreground" />
              <span>Wind</span>
            </div>
            <span className="font-medium">10 mph</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Droplets className="w-4 h-4 text-muted-foreground" />
              <span>Humidity</span>
            </div>
            <span className="font-medium">45%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
