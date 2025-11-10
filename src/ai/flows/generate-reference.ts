
'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating electronic references.
 *
 * - generateReference - A function that handles the reference generation process.
 * - GenerateReferenceInput - The input type for the generateReference function.
 * - GenerateReferenceOutput - The return type for the generateReference function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateReferenceInputSchema = z.object({
  fullName: z.string().describe("The full name of the person requesting the reference."),
  referenceType: z.enum(["study_place", "work_place", "archive"]).describe("The type of reference requested."),
  details: z.string().optional().describe("Any additional details or context for the reference."),
});
export type GenerateReferenceInput = z.infer<typeof GenerateReferenceInputSchema>;

const GenerateReferenceOutputSchema = z.object({
  referenceText: z.string().describe("The full generated text of the electronic reference."),
});
export type GenerateReferenceOutput = z.infer<typeof GenerateReferenceOutputSchema>;

export async function generateReference(input: GenerateReferenceInput): Promise<GenerateReferenceOutput> {
  return generateReferenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateReferencePrompt',
  input: {schema: GenerateReferenceInputSchema},
  output: {schema: GenerateReferenceOutputSchema},
  prompt: `You are an official at a Multi-Functional Center (MFC) in Uzbekistan, responsible for issuing official electronic references. Your task is to generate a formal reference document based on the user's request. The document should be in a formal, official style.

  Request Details:
  - Full Name: {{{fullName}}}
  - Reference Type: {{{referenceType}}}
  - Additional Details: {{{details}}}
  
  Based on the reference type, generate the appropriate document.
  
  - If the type is 'study_place', generate a reference confirming the person's place of study.
  - If the type is 'work_place', generate a reference confirming the person's place of work.
  - If the type is 'archive', generate an archival reference based on the provided details.
  
  The reference should include a header, a main body, and a formal closing. It should look like an official document. Add a placeholder for a seal and signature at the end.
  
  Generate the reference text.`,
});

const generateReferenceFlow = ai.defineFlow(
  {
    name: 'generateReferenceFlow',
    inputSchema: GenerateReferenceInputSchema,
    outputSchema: GenerateReferenceOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
