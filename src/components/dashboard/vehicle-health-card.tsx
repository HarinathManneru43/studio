import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, ToyBrick, BatteryCharging, CircleDotDashed } from 'lucide-react';

const healthMetrics = [
    { name: 'Engine Status', value: 'Optimal', icon: <ToyBrick className="w-6 h-6 text-primary" />, status: 'text-green-400' },
    { name: 'Tire Pressure', value: 'Normal', icon: <CircleDotDashed className="w-6 h-6 text-primary" />, status: 'text-green-400' },
    { name: 'Oil Level', value: 'Good', icon: <ShieldCheck className="w-6 h-6 text-primary" />, status: 'text-green-400' },
    { name: 'Battery Voltage', value: '12.6V', icon: <BatteryCharging className="w-6 h-6 text-primary" />, status: 'text-green-400' },
];

export function VehicleHealthCard() {
    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">Vehicle Health</CardTitle>
                <ShieldCheck className="w-6 h-6 text-accent" />
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                    Real-time diagnostics of your vehicle's core systems.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {healthMetrics.map((metric) => (
                        <div key={metric.name} className="p-4 bg-muted rounded-lg flex flex-col items-center justify-center text-center h-full">
                            {metric.icon}
                            <p className="font-semibold text-sm mt-2">{metric.name}</p>
                            <p className={`text-lg font-bold ${metric.status}`}>{metric.value}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
