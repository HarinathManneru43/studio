import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, TrendingUp, TrendingDown, Zap } from 'lucide-react';

export function DrivingScoreCard() {
    const score = 92;

    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">Pilot Score</CardTitle>
                <Award className="w-6 h-6 text-accent" />
            </CardHeader>
            <CardContent>
                <div className="text-5xl font-bold text-primary">{score}<span className="text-2xl text-muted-foreground">/100</span></div>
                <p className="text-xs text-muted-foreground">
                    Based on your recent flight performance.
                </p>
                <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="w-4 h-4 text-green-400" />
                            <span>Evasion Skill</span>
                        </div>
                        <span className="font-medium">95%</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                            <TrendingDown className="w-4 h-4 text-red-400" />
                            <span>Asteroid Collisions</span>
                        </div>
                        <span className="font-medium">1 event</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                            <Zap className="w-4 h-4 text-yellow-400" />
                            <span>Warp Speed Violations</span>
                        </div>
                        <span className="font-medium">3 instances</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
