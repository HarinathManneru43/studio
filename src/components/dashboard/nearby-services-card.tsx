
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Hospital, Fuel, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function NearbyServicesCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Nearby Services</CardTitle>
        <Search className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center h-full gap-4">
        <Button className="w-full">
            <Hospital className="mr-2 h-4 w-4" />
            Find Hospitals
        </Button>
        <Button className="w-full" variant="secondary">
            <Fuel className="mr-2 h-4 w-4" />
            Find Fuel Stations
        </Button>
      </CardContent>
    </Card>
  );
}
