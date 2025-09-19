'use client';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket } from 'lucide-react';

const data = [
  { name: 'Orion Spur', traffic: 45 },
  { name: 'Sagittarius Arm', traffic: 60 },
  { name: 'Perseus Arm', traffic: 80 },
  { name: 'Sol-Kepler Route', traffic: 25 },
];

export function TrafficCard() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Hyperspace Lanes</CardTitle>
        <Rocket className="w-6 h-6 text-accent" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">Moderate Congestion</div>
        <p className="text-xs text-muted-foreground">
          Minor delays in major spiral arms
        </p>
        <div className="h-[120px] mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
            >
              <XAxis
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
              />
              <Bar
                dataKey="traffic"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
