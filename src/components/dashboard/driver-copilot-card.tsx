'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, User, Send, Loader2 } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  generateDrivingAdvice,
  type GenerateDrivingAdviceOutput,
} from '@/ai/flows/generate-driving-advice';
import {
  suggestOptimalRoute,
  type SuggestOptimalRouteOutput,
} from '@/ai/flows/suggest-optimal-route';

// --- Form Schema for Optimal Route ---
const routeFormSchema = z.object({
  currentLocation: z.string().min(3, 'Current location is required.'),
  destination: z.string().min(3, 'Destination is required.'),
});
type RouteFormValues = z.infer<typeof routeFormSchema>;

export function DriverCopilotCard() {
  const [advice, setAdvice] = useState<GenerateDrivingAdviceOutput | null>(
    null
  );
  const [adviceLoading, setAdviceLoading] = useState(false);
  const [adviceError, setAdviceError] = useState<string | null>(null);

  const [route, setRoute] = useState<SuggestOptimalRouteOutput | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);

  const routeForm = useForm<RouteFormValues>({
    resolver: zodResolver(routeFormSchema),
    defaultValues: {
      currentLocation: '',
      destination: '',
    },
  });

  const handleGenerateAdvice = async () => {
    setAdviceLoading(true);
    setAdviceError(null);
    setAdvice(null);
    try {
      const result = await generateDrivingAdvice({
        roadConditions: 'Wet roads, some construction zones',
        weatherConditions: 'Light rain, moderate winds',
        trafficConditions: 'Moderate',
        driverStatus: 'Alert',
      });
      setAdvice(result);
    } catch (error) {
      setAdviceError('Failed to generate advice. Please try again.');
      console.error(error);
    } finally {
      setAdviceLoading(false);
    }
  };

  const handleSuggestRoute: SubmitHandler<RouteFormValues> = async (data) => {
    setRouteLoading(true);
    setRouteError(null);
    setRoute(null);
    try {
      const result = await suggestOptimalRoute({
        ...data,
        roadConditions: 'Wet roads, some construction zones',
        trafficCongestion: 'Moderate traffic on I-5, heavy near downtown',
        weatherConditions: 'Light rain',
      });
      setRoute(result);
    } catch (error) {
      setRouteError('Failed to suggest route. Please try again.');
      console.error(error);
    } finally {
      setRouteLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">
            Driver & AI Co-pilot
          </CardTitle>
          <Bot className="w-6 h-6 text-accent" />
        </div>
        <CardDescription className="flex items-center gap-2 pt-1">
          <User className="w-4 h-4" />
          <span>
            Driver Status:{' '}
            <span className="font-semibold text-primary">Alert</span>
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <Tabs defaultValue="advice" className="flex-grow flex flex-col">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="advice">Get Advice</TabsTrigger>
            <TabsTrigger value="route">Find Route</TabsTrigger>
          </TabsList>

          <TabsContent
            value="advice"
            className="flex-grow flex flex-col mt-4"
          >
            <div className="space-y-4 text-center flex-grow flex flex-col justify-center">
              <p className="text-sm text-muted-foreground">
                Get real-time AI driving advice based on current conditions.
              </p>
              <Button onClick={handleGenerateAdvice} disabled={adviceLoading}>
                {adviceLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Advice'
                )}
              </Button>
              {adviceError && (
                <Alert variant="destructive" className="text-left">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{adviceError}</AlertDescription>
                </Alert>
              )}
              {advice && (
                <Alert className="text-left">
                  <AlertTitle>Driving Advice</AlertTitle>
                  <AlertDescription>{advice.advice}</AlertDescription>
                </Alert>
              )}
            </div>
          </TabsContent>

          <TabsContent value="route" className="flex-grow mt-4 flex flex-col">
            <Form {...routeForm}>
              <form
                onSubmit={routeForm.handleSubmit(handleSuggestRoute)}
                className="space-y-4"
              >
                <FormField
                  control={routeForm.control}
                  name="currentLocation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Location</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 123 Main St, Anytown"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={routeForm.control}
                  name="destination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Destination</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 456 Oak Ave, Othertown"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={routeLoading}>
                  {routeLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Finding Route...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Suggest Optimal Route
                    </>
                  )}
                </Button>
              </form>
            </Form>

            {routeError && (
              <Alert variant="destructive" className="mt-4 text-left">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{routeError}</AlertDescription>
              </Alert>
            )}

            {route && (
              <div className="mt-4 space-y-4 overflow-y-auto">
                <Alert className="text-left">
                  <AlertTitle>Suggested Route</AlertTitle>
                  <AlertDescription>{route.suggestedRoute}</AlertDescription>
                </Alert>
                <Alert className="text-left" variant="default">
                  <AlertTitle>Reasoning</AlertTitle>
                  <AlertDescription>{route.reasoning}</AlertDescription>
                </Alert>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
