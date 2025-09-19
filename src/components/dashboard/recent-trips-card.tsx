import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Map, Clock, Zap } from 'lucide-react';

const recentTrips = [
  { distance: '12.5 mi', duration: '25 min', cost: '$3.50' },
  { distance: '8.2 mi', duration: '18 min', cost: '$2.10' },
  { distance: '34.1 mi', duration: '45 min', cost: '$8.20' },
  { distance: '5.0 mi', duration: '12 min', cost: '$1.50' },
];

export function RecentTripsCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Recent Trips</CardTitle>
        <Map className="w-6 h-6 text-accent" />
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          A summary of your recent journeys.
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
                    <span>Est. Cost: {trip.cost}</span>
                </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
