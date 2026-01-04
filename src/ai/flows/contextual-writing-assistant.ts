'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered writing suggestions based on the current content of a document.
 *
 * - contextualWritingAssistant - A function that takes document content as input and returns writing suggestions.
 * - ContextualWritingAssistantInput - The input type for the contextualWritingAssistant function.
 * - ContextualWritingAssistantOutput - The output type for the contextualWritingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualWritingAssistantInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The current content of the document for which writing suggestions are needed.'),
});
export type ContextualWritingAssistantInput = z.infer<
  typeof ContextualWritingAssistantInputSchema
>;

const ContextualWritingAssistantOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'AI-powered writing suggestions to improve the style, clarity, and relevance of the document content.'
    ),
});
export type ContextualWritingAssistantOutput = z.infer<
  typeof ContextualWritingAssistantOutputSchema
>;

export async function contextualWritingAssistant(
  input: ContextualWritingAssistantInput
): Promise<ContextualWritingAssistantOutput> {
  return contextualWritingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualWritingAssistantPrompt',
  input: {schema: ContextualWritingAssistantInputSchema},
  output: {schema: ContextualWritingAssistantOutputSchema},
  prompt: `You are an AI-powered writing assistant. Provide writing suggestions to improve the style, clarity, and relevance of the following document content:\n\nDocument Content:\n{{documentContent}}`,
});

const contextualWritingAssistantFlow = ai.defineFlow(
  {
    name: 'contextualWritingAssistantFlow',
    inputSchema: ContextualWritingAssistantInputSchema,
    outputSchema: ContextualWritingAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
