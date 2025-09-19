import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Map, Clock, Fuel } from 'lucide-react';

const recentTrips = [
  { distance: '15.2 miles', duration: '35 mins', cost: '$4.50' },
  { distance: '8.7 miles', duration: '22 mins', cost: '$2.80' },
  { distance: '24.1 miles', duration: '48 mins', cost: '$7.10' },
  { distance: '5.5 miles', duration: '15 mins', cost: '$1.90' },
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
                    <Fuel className="w-4 h-4" />
                    <span>Est. Cost: {trip.cost}</span>
                </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
