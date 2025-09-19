'use server';

/**
 * @fileOverview AI assistant flow to suggest interstellar routes.
 *
 * - suggestOptimalRoute - A function that suggests interstellar routes.
 * - SuggestOptimalRouteInput - The input type for the suggestOptimalRoute function.
 * - SuggestOptimalRouteOutput - The return type for the suggestOptimalRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SuggestOptimalRouteInputSchema = z.object({
  currentLocation: z
    .string()
    .describe('The current star system of the user. E.g., "Solar System".'),
  destination: z
    .string()

    .describe('The destination star system. E.g., "Alpha Centauri".'),
  celestialPhenomena: z
    .string()
    .describe('A description of current celestial phenomena, like asteroid fields or supernovas.'),
  shipStatus: z
    .string()
    .describe('A description of the user\'s ship status, like fuel level or hull integrity.'),
  missionObjective: z
    .string()
    .describe('The objective of the mission, e.g., "Exploration", "Cargo run", "Diplomacy".'),
});
export type SuggestOptimalRouteInput = z.infer<typeof SuggestOptimalRouteInputSchema>;

const SuggestOptimalRouteOutputSchema = z.object({
  suggestedRoute: z
    .string()
    .describe('A detailed description of the suggested interstellar route, considering all input factors.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the route suggestion, explaining how it avoids dangers and ensures mission success.'),
});
export type SuggestOptimalRouteOutput = z.infer<typeof SuggestOptimalRouteOutputSchema>;

export async function suggestOptimalRoute(input: SuggestOptimalRouteInput): Promise<SuggestOptimalRouteOutput> {
  return suggestOptimalRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalRoutePrompt',
  input: {schema: SuggestOptimalRouteInputSchema},
  output: {schema: SuggestOptimalRouteOutputSchema},
  prompt: `You are an AI Starship Navigator providing optimal interstellar route suggestions to pilots.

  Based on the current conditions, provide a suggested route and explain your reasoning.

  Current Location: {{{currentLocation}}}
  Destination: {{{destination}}}
  Known Celestial Phenomena: {{{celestialPhenomena}}}
  Ship Status: {{{shipStatus}}}
  Mission Objective: {{{missionObjective}}}

  Suggest an optimal route that ensures mission success and vessel safety, and explain your reasoning.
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
