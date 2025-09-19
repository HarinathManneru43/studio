import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Fuel } from 'lucide-react';

export function FuelConsumptionCard() {
  const fuelLevel = 75; // Example fuel level percentage

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Fuel Consumption</CardTitle>
        <Fuel className="w-6 h-6 text-accent" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">24.5 MPG</div>
        <p className="text-xs text-muted-foreground">
          Average consumption
        </p>
        <div className="mt-6 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Fuel Level</span>
              <span className="text-sm font-medium">{fuelLevel}%</span>
            </div>
            <Progress value={fuelLevel} aria-label={`${fuelLevel}% fuel remaining`} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Est. Range</span>
            <span className="font-medium">310 miles</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
