'use server';

/**
 * @fileOverview This flow provides driving advice based on various conditions.
 * - generateDrivingAdvice - A function that returns AI-generated driving advice.
 * - GenerateDrivingAdviceInput - The input type for the function.
 * - GenerateDrivingAdviceOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDrivingAdviceInputSchema = z.object({
  roadConditions: z.string().describe('Current road conditions (e.g., dry, wet, icy, construction).'),
  weatherConditions: z.string().describe('Current weather conditions (e.g., sunny, rainy, snowy, foggy).'),
  trafficConditions: z.string().describe('Current traffic conditions (e.g., light, moderate, heavy, standstill).'),
  driverStatus: z.string().describe('Current driver status (e.g., alert, fatigued, distracted).'),
});
export type GenerateDrivingAdviceInput = z.infer<typeof GenerateDrivingAdviceInputSchema>;

const GenerateDrivingAdviceOutputSchema = z.object({
  advice: z.string().describe('A concise, actionable piece of driving advice based on the input conditions.'),
});
export type GenerateDrivingAdviceOutput = z.infer<typeof GenerateDrivingAdviceOutputSchema>;

export async function generateDrivingAdvice(input: GenerateDrivingAdviceInput): Promise<GenerateDrivingAdviceOutput> {
  return generateDrivingAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDrivingAdvicePrompt',
  input: {schema: GenerateDrivingAdviceInputSchema},
  output: {schema: GenerateDrivingAdviceOutputSchema},
  prompt: `You are an AI co-pilot providing real-time driving advice.

  Based on the following conditions, provide a single, concise, and helpful piece of advice to ensure a safer driving experience.

  - Road: {{{roadConditions}}}
  - Weather: {{{weatherConditions}}}
  - Traffic: {{{trafficConditions}}}
  - Driver: {{{driverStatus}}}
  
  Your advice should be short and to the point.`,
});

const generateDrivingAdviceFlow = ai.defineFlow(
  {
    name: 'generateDrivingAdviceFlow',
    inputSchema: GenerateDrivingAdviceInputSchema,
    outputSchema: GenerateDrivingAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
