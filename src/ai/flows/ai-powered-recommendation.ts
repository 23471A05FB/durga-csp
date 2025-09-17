'use server';
/**
 * @fileOverview AI-powered recommendation for fertilizers and pesticides.
 *
 * - getRecommendations - A function that provides fertilizer and pesticide recommendations.
 * - RecommendationsInput - The input type for the getRecommendations function.
 * - RecommendationsOutput - The return type for the getRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendationsInputSchema = z.object({
  cropType: z.string().describe('The type of crop being grown.'),
  soilConditions: z.string().describe('Description of the soil conditions, including pH level, nutrient content, and moisture levels.'),
  pestDiseasePressures: z.string().describe('Description of the pest and disease pressures affecting the crop.'),
});
export type RecommendationsInput = z.infer<typeof RecommendationsInputSchema>;

const RecommendationsOutputSchema = z.object({
  fertilizerRecommendation: z.string().describe('Recommended fertilizer and usage guidelines.'),
  pesticideRecommendation: z.string().describe('Recommended pesticide and application methods.'),
  environmentalImpact: z.string().describe('Summary of the environmental impact of the recommendations.'),
  safetyPrecautions: z.string().describe('Important safety precautions for handling the recommended products.'),
});
export type RecommendationsOutput = z.infer<typeof RecommendationsOutputSchema>;

export async function getRecommendations(input: RecommendationsInput): Promise<RecommendationsOutput> {
  return recommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendationsPrompt',
  input: {schema: RecommendationsInputSchema},
  output: {schema: RecommendationsOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the crop type, soil conditions, and pest/disease pressures, provide recommendations for fertilizers and pesticides.

Crop Type: {{{cropType}}}
Soil Conditions: {{{soilConditions}}}
Pest/Disease Pressures: {{{pestDiseasePressures}}}

Consider the environmental impact and safety precautions for each recommendation.

Format your response as follows:

Fertilizer Recommendation: [recommendation and usage guidelines]
Pesticide Recommendation: [recommendation and application methods]
Environmental Impact: [summary of environmental impact]
Safety Precautions: [important safety precautions]`,
});

const recommendationsFlow = ai.defineFlow(
  {
    name: 'recommendationsFlow',
    inputSchema: RecommendationsInputSchema,
    outputSchema: RecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
