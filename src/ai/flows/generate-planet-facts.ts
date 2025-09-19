// src/ai/flows/generate-planet-facts.ts
'use server';

/**
 * @fileOverview AI-powered planet fact generator.
 *
 * - generatePlanetFact - A function that generates a fun fact about a planet.
 * - GeneratePlanetFactInput - The input type for the generatePlanetFact function.
 * - GeneratePlanetFactOutput - The return type for the generatePlanetFact function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlanetFactInputSchema = z.object({
  planetName: z.string().describe('The name of the planet to get a fact about.'),
});
export type GeneratePlanetFactInput = z.infer<typeof GeneratePlanetFactInputSchema>;

const GeneratePlanetFactOutputSchema = z.object({
  planetName: z.string().describe('The name of the planet the fact is about.'),
  fact: z.string().describe('A fascinating, little-known fact about the specified planet.'),
});
export type GeneratePlanetFactOutput = z.infer<typeof GeneratePlanetFactOutputSchema>;

export async function generatePlanetFact(input: GeneratePlanetFactInput): Promise<GeneratePlanetFactOutput> {
  return generatePlanetFactFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlanetFactPrompt',
  input: {schema: GeneratePlanetFactInputSchema},
  output: {schema: GeneratePlanetFactOutputSchema},
  prompt: `You are a brilliant astronomer with a knack for telling fascinating stories about the cosmos.

  A user wants to know a fun fact about the planet: {{{planetName}}}.

  Provide one interesting, little-known fact about this planet. Make it sound wondrous and exciting.

  Fact about {{{planetName}}}:`,
});

const generatePlanetFactFlow = ai.defineFlow(
  {
    name: 'generatePlanetFactFlow',
    inputSchema: GeneratePlanetFactInputSchema,
    outputSchema: GeneratePlanetFactOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
