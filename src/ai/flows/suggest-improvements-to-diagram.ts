'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest improvements to a diagram related to library automation projects.
 *
 * The flow takes a diagram (as a text description) as input and returns suggestions for improvements or missing components.
 *
 * @interface SuggestImprovementsToDiagramInput - The input interface for the suggestImprovementsToDiagram function.
 * @interface SuggestImprovementsToDiagramOutput - The output interface for the suggestImprovementsToDiagram function.
 * @function suggestImprovementsToDiagram - The main function to trigger the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestImprovementsToDiagramInputSchema = z.object({
  diagramDescription: z
    .string()
    .describe('A description of the current diagram for a library automation project.'),
});

export type SuggestImprovementsToDiagramInput = z.infer<
  typeof SuggestImprovementsToDiagramInputSchema
>;

const SuggestImprovementsToDiagramOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of suggestions for improving the diagram, including missing components or refinements.'
    ),
});

export type SuggestImprovementsToDiagramOutput = z.infer<
  typeof SuggestImprovementsToDiagramOutputSchema
>;

export async function suggestImprovementsToDiagram(
  input: SuggestImprovementsToDiagramInput
): Promise<SuggestImprovementsToDiagramOutput> {
  return suggestImprovementsToDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestImprovementsToDiagramPrompt',
  input: {schema: SuggestImprovementsToDiagramInputSchema},
  output: {schema: SuggestImprovementsToDiagramOutputSchema},
  prompt: `You are an expert in library automation projects and life cycle diagrams.

  Based on the following diagram description, suggest improvements or missing components to make it more comprehensive and aligned with common practices in library automation.

  Diagram Description: {{{diagramDescription}}}

  Suggestions:`,
});

const suggestImprovementsToDiagramFlow = ai.defineFlow(
  {
    name: 'suggestImprovementsToDiagramFlow',
    inputSchema: SuggestImprovementsToDiagramInputSchema,
    outputSchema: SuggestImprovementsToDiagramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
