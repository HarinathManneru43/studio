'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, User, Send, Loader2, Sparkles } from 'lucide-react';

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
  FormMessage,
} from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { generatePlanetFact, type GeneratePlanetFactOutput } from '@/ai/flows/generate-planet-facts';
import { suggestOptimalRoute } from '@/ai/flows/suggest-optimal-route';
import { ScrollArea } from '../ui/scroll-area';

// --- Form Schema for Interstellar Route ---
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
  const [fact, setFact] = useState<GeneratePlanetFactOutput | null>(
    null
  );
  const [factLoading, setFactLoading] = useState(false);
  const [factError, setFactError] = useState<string | null>(null);

  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const routeForm = useForm<RouteFormValues>({
    resolver: zodResolver(routeFormSchema),
    defaultValues: {
      currentLocation: 'Solar System',
      destination: '',
    },
  });

  const handleGenerateFact = async () => {
    setFactLoading(true);
    setFactError(null);
    setFact(null);
    try {
      const result = await generatePlanetFact({
        planetName: 'Jupiter',
      });
      setFact(result);
    } catch (error) {
      setFactError('Failed to generate fact. Please try again.');
      console.error(error);
    } finally {
      setFactLoading(false);
    }
  };

  const handleSuggestRoute: SubmitHandler<RouteFormValues> = async (data) => {
    setRouteLoading(true);
    setRouteError(null);

    const userMessage: ChatMessage = {
      sender: 'user',
      message: `From: ${data.currentLocation}, To: ${data.destination}`,
    };
    setChatHistory((prev) => [...prev, userMessage]);
    routeForm.reset();

    try {
      const result = await suggestOptimalRoute({
        ...data,
        celestialPhenomena: 'Solar flare activity near Alpha Centauri',
        shipStatus: 'All systems nominal, 95% fuel',
        missionObjective: 'Exploration',
      });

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
            AI Assistant
          </CardTitle>
          <Bot className="w-6 h-6 text-accent" />
        </div>
        <CardDescription className="flex items-center gap-2 pt-1">
          <User className="w-4 h-4" />
          <span>
            Pilot Status:{' '}
            <span className="font-semibold text-primary">Ready for Command</span>
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <Tabs defaultValue="route" className="flex-grow flex flex-col">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="route">Stellar Navigation</TabsTrigger>
            <TabsTrigger value="advice">Galactic Facts</TabsTrigger>
          </TabsList>

          <TabsContent
            value="route"
            className="flex-grow flex flex-col mt-4"
          >
            <ScrollArea className="flex-grow h-64 pr-4">
              <div className="space-y-4">
                {chatHistory.map((chat, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 ${
                      chat.sender === 'user' ? 'justify-end' : ''
                    }`}
                  >
                    {chat.sender === 'bot' && (
                      <Bot className="w-6 h-6 text-accent flex-shrink-0" />
                    )}
                    <div
                      className={`rounded-lg px-4 py-2 text-sm ${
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
                     <Bot className="w-6 h-6 text-accent flex-shrink-0" />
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
                className="mt-4 space-y-4"
              >
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                <FormField
                  control={routeForm.control}
                  name="currentLocation"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="Current Location"
                          {...field}
                          className="bg-muted"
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
                      <FormControl>
                        <Input
                          placeholder="Destination"
                          {...field}
                          className="bg-muted"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                </div>
                <Button type="submit" className="w-full" disabled={routeLoading}>
                  {routeLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Calculating Trajectory...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Engage
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </TabsContent>

          <TabsContent
            value="advice"
            className="flex-grow flex flex-col mt-4"
          >
            <div className="space-y-4 text-center flex-grow flex flex-col justify-center">
              <p className="text-sm text-muted-foreground">
                Get a random fascinating fact about a planet in our galaxy.
              </p>
              <Button onClick={handleGenerateFact} disabled={factLoading}>
                {factLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Querying Star-Charts...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Fact
                  </>
                )}
              </Button>
              {factError && (
                <Alert variant="destructive" className="text-left">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{factError}</AlertDescription>
                </Alert>
              )}
              {fact && (
                <Alert className="text-left">
                  <AlertTitle>Fact about {fact.planetName}</AlertTitle>
                  <AlertDescription>{fact.fact}</AlertDescription>
                </Alert>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
