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
import { generateDrivingAdvice } from '@/ai/flows/generate-driving-advice';
import { ScrollArea } from '../ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';


const routeFormSchema = z.object({
  currentLocation: z.string().min(3, 'Current location is required.'),
  destination: z.string().min(3, 'Destination is required.'),
});
type RouteFormValues = z.infer<typeof routeFormSchema>;

const adviceFormSchema = z.object({
    roadConditions: z.string(),
    weatherConditions: z.string(),
    trafficConditions: z.string(),
});
type AdviceFormValues = z.infer<typeof adviceFormSchema>;


type ChatMessage = {
  sender: 'user' | 'bot';
  message: string | React.ReactNode;
};

export function AIAssistantCard() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [advice, setAdvice] = useState('');

  const routeForm = useForm<RouteFormValues>({
    resolver: zodResolver(routeFormSchema),
    defaultValues: {
      currentLocation: '',
      destination: '',
    },
  });

  const adviceForm = useForm<AdviceFormValues>({
      resolver: zodResolver(adviceFormSchema),
      defaultValues: {
          roadConditions: 'dry',
          weatherConditions: 'clear',
          trafficConditions: 'light',
      }
  })

  const handleSuggestRoute: SubmitHandler<RouteFormValues> = async (data) => {
    setLoading(true);
    setError(null);

    const userMessage: ChatMessage = {
      sender: 'user',
      message: `Find a route from ${data.currentLocation} to ${data.destination}.`,
    };
    setChatHistory((prev) => [...prev, userMessage]);
    
    try {
      const result = await suggestOptimalRoute({
        ...data,
        trafficConditions: 'moderate',
        weatherConditions: 'clear',
        missionObjective: 'fastest route',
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

  const handleGetAdvice: SubmitHandler<AdviceFormValues> = async (data) => {
      setLoading(true);
      setError(null);
      setAdvice('');
      try {
          const result = await generateDrivingAdvice({
              ...data,
              driverStatus: 'alert',
          });
          setAdvice(result.advice);
      } catch (error) {
          setError('Failed to get driving advice. Please try again.');
      } finally {
          setLoading(false);
      }
  }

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
       <Tabs defaultValue="navigate" className="w-full flex-grow flex flex-col">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="navigate">Navigation</TabsTrigger>
            <TabsTrigger value="advice">Driving Advice</TabsTrigger>
          </TabsList>
          <TabsContent value="navigate" className="flex-grow flex flex-col">
                <ScrollArea className="flex-grow h-72 pr-4">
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
          </TabsContent>
           <TabsContent value="advice" className="flex-grow flex flex-col">
               <Form {...adviceForm}>
                   <form onSubmit={adviceForm.handleSubmit(handleGetAdvice)} className="space-y-4">
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                           <FormField
                               control={adviceForm.control}
                               name="roadConditions"
                               render={({ field }) => (
                                   <FormItem>
                                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                                           <FormControl>
                                               <SelectTrigger>
                                                   <SelectValue placeholder="Road Conditions" />
                                               </SelectTrigger>
                                           </FormControl>
                                           <SelectContent>
                                               <SelectItem value="dry">Dry</SelectItem>
                                               <SelectItem value="wet">Wet</SelectItem>
                                               <SelectItem value="icy">Icy</SelectItem>
                                               <SelectItem value="construction">Construction</SelectItem>
                                           </SelectContent>
                                       </Select>
                                   </FormItem>
                               )}
                           />
                           <FormField
                               control={adviceForm.control}
                               name="weatherConditions"
                               render={({ field }) => (
                                   <FormItem>
                                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                                           <FormControl>
                                               <SelectTrigger>
                                                   <SelectValue placeholder="Weather Conditions" />
                                               </SelectTrigger>
                                           </FormControl>
                                           <SelectContent>
                                               <SelectItem value="sunny">Sunny</SelectItem>
                                               <SelectItem value="rainy">Rainy</SelectItem>
                                               <SelectItem value="snowy">Snowy</SelectItem>
                                               <SelectItem value="foggy">Foggy</SelectItem>
                                           </SelectContent>
                                       </Select>
                                   </FormItem>
                               )}
                           />
                            <FormField
                               control={adviceForm.control}
                               name="trafficConditions"
                               render={({ field }) => (
                                   <FormItem>
                                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                                           <FormControl>
                                               <SelectTrigger>
                                                   <SelectValue placeholder="Traffic Conditions" />
                                               </SelectTrigger>
                                           </FormControl>
                                           <SelectContent>
                                               <SelectItem value="light">Light</SelectItem>
                                               <SelectItem value="moderate">Moderate</SelectItem>
                                               <SelectItem value="heavy">Heavy</SelectItem>
                                               <SelectItem value="standstill">Standstill</SelectItem>
                                           </SelectContent>
                                       </Select>
                                   </FormItem>
                               )}
                           />
                       </div>
                       <Button type="submit" disabled={loading} className='w-full'>
                           {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                           Get Advice
                       </Button>
                   </form>
               </Form>
                {advice && (
                   <Alert className="mt-4">
                       <Sparkles className="h-4 w-4" />
                       <AlertTitle>Your Driving Advice</AlertTitle>
                       <AlertDescription>
                           {advice}
                       </AlertDescription>
                   </Alert>
                )}
           </TabsContent>
        </Tabs>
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
