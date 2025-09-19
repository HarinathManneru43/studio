import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Map, Clock, Zap } from 'lucide-react';

const recentTrips = [
  { distance: '120 Parsecs', duration: '3.2 Cycles', energy: '450 G-Cells' },
  { distance: '78 Parsecs', duration: '1.8 Cycles', energy: '280 G-Cells' },
  { distance: '250 Parsecs', duration: '5.1 Cycles', energy: '910 G-Cells' },
  { distance: '42 Parsecs', duration: '0.9 Cycles', energy: '150 G-Cells' },
];

export function RecentTripsCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Recent Voyages</CardTitle>
        <Map className="w-6 h-6 text-accent" />
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          A summary of your recent interstellar journeys.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {recentTrips.map((trip, index) => (
            <div key={index} className="p-4 bg-muted rounded-lg">
                <p className="text-xl font-bold text-primary">{trip.distance}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <Clock className="w-4 h-4" />
                    <span>{trip.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Zap className="w-4 h-4" />
                    <span>Energy Used: {trip.energy}</span>
                </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
