
'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserCheck, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { generateDrivingAdvice } from '@/ai/flows/generate-driving-advice';
import { Alert, AlertDescription } from '../ui/alert';

export function DriverStatusCard() {
    const [status, setStatus] = useState('Alert');
    const [advice, setAdvice] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleStatusChange = async (newStatus: string) => {
        setStatus(newStatus);
        setLoading(true);
        setAdvice(null);
        try {
            const result = await generateDrivingAdvice({
                driverStatus: newStatus,
                roadConditions: 'Dry',
                trafficConditions: 'Light',
                weatherConditions: 'Clear'
            });
            setAdvice(result.advice);
        } catch (error) {
            setAdvice('Could not get advice at this time.');
        } finally {
            setLoading(false);
        }
    }

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">Driver Status</CardTitle>
        <UserCheck className="w-5 h-5 text-primary" />
      </CardHeader>
      <CardContent>
        <Select onValueChange={handleStatusChange} defaultValue={status}>
            <SelectTrigger>
                <SelectValue placeholder="Select driver status" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="Alert">Alert</SelectItem>
                <SelectItem value="Fatigued">Fatigued</SelectItem>
                <SelectItem value="Distracted">Distracted</SelectItem>
            </SelectContent>
        </Select>
        <div className='mt-2 min-h-[60px]'>
            {loading && <div className='flex justify-center items-center pt-4'><Loader2 className="h-5 w-5 animate-spin" /></div>}
            {advice && (
                 <Alert className="mt-2">
                    <AlertDescription>{advice}</AlertDescription>
                </Alert>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
