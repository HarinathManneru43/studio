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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const routeForm = useForm<RouteFormValues>({
    resolver: zodResolver(routeFormSchema),
    defaultValues: {
      currentLocation: '',
      destination: '',
    },
  });

  const handleSuggestRoute: SubmitHandler<RouteFormValues> = async (data) => {
    setLoading(true);
    setError(null);

    const userMessage: ChatMessage = {
      sender: 'user',
      message: `Find the safest route from ${data.currentLocation} to ${data.destination}.`,
    };
    setChatHistory((prev) => [...prev, userMessage]);
    
    try {
      const result = await suggestOptimalRoute({
        ...data,
        trafficConditions: 'moderate',
        weatherConditions: 'clear',
        missionObjective: 'safest route',
      });
      routeForm.reset();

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
      setError('Failed to suggest route. Please try again.');
      const errorMessage: ChatMessage = {
        sender: 'bot',
        message: 'Sorry, I failed to suggest a route. Please try again.',
      };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <Bot className="w-6 h-6 text-primary" />
            AI Co-pilot
          </CardTitle>
        </div>
        <CardDescription>
          Your personal assistant for navigation and real-time driving advice.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
          <ScrollArea className="flex-grow h-96 pr-4">
            <div className="space-y-4">
              {chatHistory.length === 0 && (
                <div className="flex items-center justify-center h-full">
                  <p className="text-muted-foreground">
                    Enter a location and destination to start.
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
              {loading && (
                <div className="flex items-start gap-3">
                  <Bot className="w-6 h-6 text-primary flex-shrink-0" />
                  <div className='rounded-lg px-4 py-2 text-sm bg-muted'>
                      <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="mt-4 pt-4 border-t">
            <Form {...routeForm}>
              <form
                onSubmit={routeForm.handleSubmit(handleSuggestRoute)}
                className="grid grid-cols-12 gap-2"
              >
                <div className="col-span-5">
                    <FormField
                    control={routeForm.control}
                    name="currentLocation"
                    render={({ field }) => (
                        <FormItem>
                        <FormControl>
                            <Input placeholder="Current Location" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                  <div className="col-span-5">
                    <FormField
                    control={routeForm.control}
                    name="destination"
                    render={({ field }) => (
                        <FormItem>
                        <FormControl>
                            <Input placeholder="Destination" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <div className="col-span-2">
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    <span className="sr-only">Find Route</span>
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
      </CardContent>
    </Card>
  );
}
