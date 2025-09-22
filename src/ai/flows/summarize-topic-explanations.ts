'use server';

/**
 * @fileOverview Summarizes a STEM topic explanation to provide a quick grasp of key concepts.
 *
 * - summarizeTopicExplanation - A function that summarizes a STEM topic explanation.
 * - SummarizeTopicExplanationInput - The input type for the summarizeTopicExplanation function.
 * - SummarizeTopicExplanationOutput - The return type for the summarizeTopicExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTopicExplanationInputSchema = z.object({
  topicExplanation: z
    .string()
    .describe('The STEM topic explanation to be summarized.'),
});
export type SummarizeTopicExplanationInput = z.infer<
  typeof SummarizeTopicExplanationInputSchema
>;

const SummarizeTopicExplanationOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the STEM topic.'),
});
export type SummarizeTopicExplanationOutput = z.infer<
  typeof SummarizeTopicExplanationOutputSchema
>;

export async function summarizeTopicExplanation(
  input: SummarizeTopicExplanationInput
): Promise<SummarizeTopicExplanationOutput> {
  return summarizeTopicExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeTopicExplanationPrompt',
  input: {schema: SummarizeTopicExplanationInputSchema},
  output: {schema: SummarizeTopicExplanationOutputSchema},
  prompt: `Summarize the following STEM topic explanation in a concise manner:

{{{topicExplanation}}}`,
});

const summarizeTopicExplanationFlow = ai.defineFlow(
  {
    name: 'summarizeTopicExplanationFlow',
    inputSchema: SummarizeTopicExplanationInputSchema,
    outputSchema: SummarizeTopicExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
