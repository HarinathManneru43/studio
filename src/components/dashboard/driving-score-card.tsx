import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, TrendingUp, TrendingDown, Zap } from 'lucide-react';

export function DrivingScoreCard() {
    const score = 88;

    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">Driving Score</CardTitle>
                <Award className="w-6 h-6 text-primary" />
            </CardHeader>
            <CardContent>
                <div className="text-5xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
                <p className="text-xs text-muted-foreground">
                    Based on your recent driving performance.
                </p>
                <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="w-4 h-4 text-green-400" />
                            <span>Smoothness</span>
                        </div>
                        <span className="font-medium">95%</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                            <TrendingDown className="w-4 h-4 text-destructive" />
                            <span>Harsh Braking</span>
                        </div>
                        <span className="font-medium">2 events</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                            <Zap className="w-4 h-4 text-yellow-400" />
                            <span>Speeding</span>
                        </div>
                        <span className="font-medium">5 instances</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
