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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { suggestOptimalRoute } from '@/ai/flows/suggest-optimal-route';
import { ScrollArea } from '../ui/scroll-area';

// --- Form Schema for Find Route ---
const routeFormSchema = z.object({
  currentLocation: z.string().min(3, 'Current location is required.'),
  destination: z.string().min(3, 'Destination is required.'),
});
type RouteFormValues = z.infer<typeof routeFormSchema>;

type ChatMessage = {
  sender: 'user' | 'bot';
  message: string | React.ReactNode;
};

export function AIAssistantCard() {
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const routeForm = useForm<RouteFormValues>({
    resolver: zodResolver(routeFormSchema),
    defaultValues: {
      currentLocation: 'New York, NY',
      destination: '',
    },
  });

  const handleSuggestRoute: SubmitHandler<RouteFormValues> = async (data) => {
    setRouteLoading(true);
    setRouteError(null);

    const userMessage: ChatMessage = {
      sender: 'user',
      message: `From: ${data.currentLocation}, To: ${data.destination}`,
    };
    setChatHistory((prev) => [...prev, userMessage]);
    

    try {
      const result = await suggestOptimalRoute({
        currentLocation: data.currentLocation,
        destination: data.destination,
        trafficConditions: 'moderate',
        weatherConditions: 'clear',
        missionObjective: 'Reach destination quickly and safely'
      });
      routeForm.reset({currentLocation: data.currentLocation, destination: ''});

      const botMessage: ChatMessage = {
        sender: 'bot',
        message: (
          <div className="space-y-2">
            <p className="font-semibold">Suggested Route:</p>
            <p>{result.suggestedRoute}</p>
            <p className="font-semibold mt-2">Reasoning:</p>
            <p>{result.reasoning}</p>
          </div>
        ),
      };
      setChatHistory((prev) => [...prev, botMessage]);
    } catch (error) {
      setRouteError('Failed to suggest route. Please try again.');
      console.error(error);
      const errorMessage: ChatMessage = {
        sender: 'bot',
        message: 'Sorry, I failed to suggest a route. Please try again.',
      };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setRouteLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">
            AI Co-pilot
          </CardTitle>
          <Bot className="w-6 h-6 text-primary" />
        </div>
        <CardDescription>
          Your personal assistant for navigation and driving advice.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <div className="flex-grow flex flex-col">
            <ScrollArea className="flex-grow h-72 pr-4">
              <div className="space-y-4">
                 {chatHistory.length === 0 && (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">
                      Enter a location and destination to start navigation.
                    </p>
                  </div>
                )}
                {chatHistory.map((chat, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 ${
                      chat.sender === 'user' ? 'justify-end' : ''
                    }`}
                  >
                    {chat.sender === 'bot' && (
                      <Bot className="w-6 h-6 text-primary flex-shrink-0" />
                    )}
                    <div
                      className={`rounded-lg px-4 py-2 text-sm max-w-sm ${
                        chat.sender === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      {chat.message}
                    </div>
                     {chat.sender === 'user' && (
                      <User className="w-6 h-6 text-primary flex-shrink-0" />
                    )}
                  </div>
                ))}
                {routeLoading && (
                  <div className="flex items-start gap-3">
                     <Bot className="w-6 h-6 text-primary flex-shrink-0" />
                     <div className='rounded-lg px-4 py-2 text-sm bg-muted'>
                        <Loader2 className="h-4 w-4 animate-spin" />
                     </div>
                  </div>
                )}
                 {routeError && (
                    <Alert variant="destructive" className="mt-4 text-left">
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{routeError}</AlertDescription>
                    </Alert>
                )}
              </div>
            </ScrollArea>
             <Form {...routeForm}>
              <form
                onSubmit={routeForm.handleSubmit(handleSuggestRoute)}
                className="mt-4 pt-4 border-t"
              >
                <div className='grid grid-cols-1 sm:grid-cols-12 gap-2'>
                  <div className="sm:col-span-5">
                    <FormField
                      control={routeForm.control}
                      name="currentLocation"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              placeholder="Current Location"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <FormField
                      control={routeForm.control}
                      name="destination"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              placeholder="Destination"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="submit" className="w-full" disabled={routeLoading}>
                      {routeLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                       <span className="sr-only">Find Route</span>
                    </Button>
                  </div>
                </div>
              </form>
            </Form>
        </div>
      </CardContent>
    </Card>
  );
}
