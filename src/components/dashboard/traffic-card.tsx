
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Car } from 'lucide-react';

export function TrafficCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Live Traffic</CardTitle>
        <Car className="w-5 h-5 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">Light</div>
        <p className="text-xs text-muted-foreground">
          Minimal delays expected
        </p>
      </CardContent>
    </Card>
  );
}
