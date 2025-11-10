'use server';

/**
 * @fileOverview Generates a life cycle diagram for a library automation project based on a user prompt.
 *
 * - generateDiagramFromPrompt - A function that generates a diagram based on the prompt.
 * - GenerateDiagramInput - The input type for the generateDiagramFromPrompt function.
 * - GenerateDiagramOutput - The return type for the generateDiagramFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDiagramInputSchema = z.object({
  prompt: z.string().describe('A description of the library automation project.'),
});
export type GenerateDiagramInput = z.infer<typeof GenerateDiagramInputSchema>;

const GenerateDiagramOutputSchema = z.object({
  diagram: z.string().describe('A life cycle diagram for the library automation project.'),
});
export type GenerateDiagramOutput = z.infer<typeof GenerateDiagramOutputSchema>;

export async function generateDiagramFromPrompt(input: GenerateDiagramInput): Promise<GenerateDiagramOutput> {
  return generateDiagramFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDiagramPrompt',
  input: {schema: GenerateDiagramInputSchema},
  output: {schema: GenerateDiagramOutputSchema},
  prompt: `You are an expert in creating life cycle diagrams for library automation projects. Based on the description provided, generate a life cycle diagram.

Description: {{{prompt}}}`,
});

const generateDiagramFlow = ai.defineFlow(
  {
    name: 'generateDiagramFlow',
    inputSchema: GenerateDiagramInputSchema,
    outputSchema: GenerateDiagramOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
