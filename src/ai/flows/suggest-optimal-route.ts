'use server';

/**
 * @fileOverview AI assistant flow to suggest optimal driving routes.
 *
 * - suggestOptimalRoute - A function that suggests optimal driving routes.
 * - SuggestOptimalRouteInput - The input type for the suggestOptimalRoute function.
 * - SuggestOptimalRouteOutput - The return type for the suggestOptimalRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SuggestOptimalRouteInputSchema = z.object({
  currentLocation: z
    .string()
    .describe('The starting address or location. E.g., "1600 Amphitheatre Parkway, Mountain View, CA".'),
  destination: z
    .string()
    .describe('The destination address or location. E.g., "San Francisco, CA".'),
  trafficConditions: z
    .string()
    .describe('A description of current traffic conditions, like "heavy", "light", or "standstill".'),
  weatherConditions: z
    .string()
    .describe('A description of the weather, e.g., "rainy", "sunny", "snowy".'),
  missionObjective: z
    .string()
    .describe('The objective of the trip, e.g., "scenic route", "fastest route", "avoid tolls", "safest route".'),
});
export type SuggestOptimalRouteInput = z.infer<typeof SuggestOptimalRouteInputSchema>;

const SuggestOptimalRouteOutputSchema = z.object({
  suggestedRoute: z
    .string()
    .describe('A detailed description of the suggested driving route, including major roads and turns.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the route suggestion, explaining how it considers traffic, weather, safety, and objectives.'),
});
export type SuggestOptimalRouteOutput = z.infer<typeof SuggestOptimalRouteOutputSchema>;

export async function suggestOptimalRoute(input: SuggestOptimalRouteInput): Promise<SuggestOptimalRouteOutput> {
  return suggestOptimalRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalRoutePrompt',
  input: {schema: SuggestOptimalRouteInputSchema},
  output: {schema: SuggestOptimalRouteOutputSchema},
  prompt: `You are an AI Co-pilot providing optimal driving route suggestions to drivers.

  Your primary goal is to provide the safest route possible, while also considering the user's mission objective.

  Based on the current conditions, provide a suggested route and explain your reasoning.

  Current Location: {{{currentLocation}}}
  Destination: {{{destination}}}
  Current Traffic: {{{trafficConditions}}}
  Current Weather: {{{weatherConditions}}}
  Trip Objective: {{{missionObjective}}}

  Suggest an optimal and safe route that considers all factors. Be descriptive in the route suggestion, mentioning key highways or streets.
  `,
});

const suggestOptimalRouteFlow = ai.defineFlow(
  {
    name: 'suggestOptimalRouteFlow',
    inputSchema: SuggestOptimalRouteInputSchema,
    outputSchema: SuggestOptimalRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
