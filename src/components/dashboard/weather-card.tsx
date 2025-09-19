import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Wind, Rss } from 'lucide-react';

export function WeatherCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Stellar Conditions</CardTitle>
        <Sun className="w-6 h-6 text-accent" />
      </CardHeader>
      <CardContent>
        <div className="text-5xl font-bold">-270°C</div>
        <p className="text-xs text-muted-foreground">
          Deep space, clear of cosmic dust
        </p>
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Wind className="w-4 h-4 text-muted-foreground" />
              <span>Solar Wind</span>
            </div>
            <span className="font-medium">400 km/s</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Rss className="w-4 h-4 text-muted-foreground" />
              <span>Radiation</span>
            </div>
            <span className="font-medium">5 mSv</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
