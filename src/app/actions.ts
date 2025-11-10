
"use server";

import { z } from "zod";
import { generateDiagramFromPrompt } from "@/ai/flows/generate-diagram-from-prompt";
import { suggestImprovementsToDiagram } from "@/ai/flows/suggest-improvements-to-diagram";
import { generateReference, GenerateReferenceInput } from "@/ai/flows/generate-reference";

const diagramSchema = z.object({
  prompt: z.string().min(10, { message: "Prompt must be at least 10 characters long." }),
});

export type FormState = {
  message: string;
  diagram?: string;
  fields?: Record<string, string>;
};

export async function generateDiagramAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = diagramSchema.safeParse({
    prompt: formData.get("prompt"),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    return {
      message: "Please fix the errors below.",
      fields: {
        prompt: fieldErrors.prompt?.join(", ") || "",
      },
    };
  }

  try {
    const result = await generateDiagramFromPrompt({ prompt: validatedFields.data.prompt });
    if (result && result.diagram) {
      return { message: "success", diagram: result.diagram };
    } else {
      return { message: "Failed to generate diagram. The result was empty." };
    }
  } catch (e) {
    const error = e as Error;
    return { message: `An error occurred: ${error.message}` };
  }
}

export async function getSuggestions(diagramDescription: string): Promise<{ suggestions?: string; error?: string }> {
    if (!diagramDescription) {
        return { error: "Diagram description cannot be empty." };
    }
    try {
        const result = await suggestImprovementsToDiagram({ diagramDescription });
        if (result && result.suggestions) {
            return { suggestions: result.suggestions };
        }
        return { error: "Failed to get suggestions. The result was empty." };
    } catch (e) {
        const error = e as Error;
        return { error: `An error occurred: ${error.message}` };
    }
}

export async function generateReferenceAction(input: GenerateReferenceInput): Promise<{ reference?: string; error?: string }> {
    try {
        const result = await generateReference(input);
        if (result && result.referenceText) {
            return { reference: result.referenceText };
        }
        return { error: "Failed to generate reference. The result was empty." };
    } catch (e) {
        const error = e as Error;
        return { error: `An error occurred: ${error.message}` };
    }
}
