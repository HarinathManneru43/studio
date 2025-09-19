'use server';

/**
 * @fileOverview AI co-pilot flow to suggest optimal routes based on real-time conditions.
 *
 * - suggestOptimalRoute - A function that suggests alternative routes.
 * - SuggestOptimalRouteInput - The input type for the suggestOptimalRoute function.
 * - SuggestOptimalRouteOutput - The return type for the suggestOptimalRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SuggestOptimalRouteInputSchema = z.object({
  currentLocation: z
    .string()
    .describe('The current location of the driver. E.g., "1600 Amphitheatre Parkway, Mountain View, CA".'),
  destination: z
    .string()
    .describe('The destination of the driver. E.g., "San Francisco, CA".'),
  roadConditions: z
    .string()
    .describe('A description of current road conditions, including closures, hazards, and construction zones.'),
  trafficCongestion: z
    .string()
    .describe('A description of current traffic congestion levels on different routes.'),
  weatherConditions: z
    .string()
    .describe('A description of current weather conditions, including rain, snow, and ice.'),
});
export type SuggestOptimalRouteInput = z.infer<typeof SuggestOptimalRouteInputSchema>;

const SuggestOptimalRouteOutputSchema = z.object({
  suggestedRoute: z
    .string()
    .describe('A detailed description of the suggested optimal route, considering all input factors.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the route suggestion, explaining how it avoids delays and improves efficiency.'),
});
export type SuggestOptimalRouteOutput = z.infer<typeof SuggestOptimalRouteOutputSchema>;

export async function suggestOptimalRoute(input: SuggestOptimalRouteInput): Promise<SuggestOptimalRouteOutput> {
  return suggestOptimalRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalRoutePrompt',
  input: {schema: SuggestOptimalRouteInputSchema},
  output: {schema: SuggestOptimalRouteOutputSchema},
  prompt: `You are an AI co-pilot providing optimal route suggestions to drivers.

  Based on the current conditions, provide a suggested route and explain your reasoning.

  Current Location: {{{currentLocation}}}
  Destination: {{{destination}}}
  Road Conditions: {{{roadConditions}}}
  Traffic Congestion: {{{trafficCongestion}}}
  Weather Conditions: {{{weatherConditions}}}

  Suggest an optimal route that avoids delays and improves efficiency, and explain your reasoning.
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
