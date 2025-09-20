
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Hospital, Fuel, Wrench, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function NearbyServicesCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Nearby Services</CardTitle>
        <Search className="h-6 w-6 text-primary" />
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4">
        <Button className="w-full h-24 flex-col">
            <Hospital className="h-6 w-6 mb-1" />
            Find Hospitals
        </Button>
        <Button className="w-full h-24 flex-col" variant="secondary">
            <Fuel className="h-6 w-6 mb-1" />
            Find Fuel
        </Button>
        <Button className="w-full h-24 flex-col col-span-2" variant="outline">
            <Wrench className="h-6 w-6 mb-1" />
            Find Mechanics
        </Button>
      </CardContent>
    </Card>
  );
}
