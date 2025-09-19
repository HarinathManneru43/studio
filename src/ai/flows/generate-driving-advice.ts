// src/ai/flows/generate-driving-advice.ts
'use server';

/**
 * @fileOverview AI-powered driving advice based on real-time conditions.
 *
 * - generateDrivingAdvice - A function that generates driving advice.
 * - GenerateDrivingAdviceInput - The input type for the generateDrivingAdvice function.
 * - GenerateDrivingAdviceOutput - The return type for the generateDrivingAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDrivingAdviceInputSchema = z.object({
  roadConditions: z.string().describe('Current road conditions (e.g., dry, wet, icy, construction).'),
  weatherConditions: z.string().describe('Current weather conditions (e.g., sunny, rainy, snowy, foggy).'),
  trafficConditions: z.string().describe('Current traffic conditions (e.g., light, moderate, heavy, standstill).'),
  driverStatus: z.string().describe('Current driver status (e.g., alert, fatigued).'),
});
export type GenerateDrivingAdviceInput = z.infer<typeof GenerateDrivingAdviceInputSchema>;

const GenerateDrivingAdviceOutputSchema = z.object({
  advice: z.string().describe('AI-generated driving advice based on the input conditions.'),
});
export type GenerateDrivingAdviceOutput = z.infer<typeof GenerateDrivingAdviceOutputSchema>;

export async function generateDrivingAdvice(input: GenerateDrivingAdviceInput): Promise<GenerateDrivingAdviceOutput> {
  return generateDrivingAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDrivingAdvicePrompt',
  input: {schema: GenerateDrivingAdviceInputSchema},
  output: {schema: GenerateDrivingAdviceOutputSchema},
  prompt: `You are an AI co-pilot providing real-time driving advice to drivers.

  Based on the current road, weather, and traffic conditions, and the driver's status, provide concise and helpful advice to ensure a safer driving experience.

Current Conditions:
Road Conditions: {{{roadConditions}}}
Weather Conditions: {{{weatherConditions}}}
Traffic Conditions: {{{trafficConditions}}}
Driver Status: {{{driverStatus}}}

Driving Advice:`,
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
