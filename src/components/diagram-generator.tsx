"use client";

import { useEffect, useState, useTransition } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { generateDiagramAction, getSuggestions } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, Loader2, Clipboard, Lightbulb } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const initialState: {
    message: string;
    fields?: Record<string, string>;
    diagram?: string;
} = {
  message: "",
  fields: {},
  diagram: undefined,
};

const templates = [
    "A life cycle for a simple book borrowing and returning process in a library.",
    "Diagram for a library's digital archive system, from acquisition to public access.",
    "Automated inventory management system for a university library, including ordering, receiving, and shelving books.",
];

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate Diagram
        </Button>
    )
}

export function DiagramGenerator() {
    const [formState, formAction] = useFormState(generateDiagramAction, initialState);
    const { toast } = useToast();
    const [prompt, setPrompt] = useState("");

    const [suggestions, setSuggestions] = useState<string | null>(null);
    const [isSuggestionLoading, startSuggestionTransition] = useTransition();
    const [isSuggestionDialogOpen, setIsSuggestionDialogOpen] = useState(false);

    useEffect(() => {
        if (formState.message && formState.message !== 'success') {
          toast({
            variant: "destructive",
            title: "Error",
            description: formState.message,
          });
        }
    }, [formState, toast]);

    const handleCopy = (text: string, type: string) => {
        navigator.clipboard.writeText(text).then(() => {
          toast({
            title: "Copied to clipboard",
            description: `The ${type} has been copied to your clipboard.`,
          });
        });
    };

    const handleGetSuggestions = (diagram: string) => {
        startSuggestionTransition(async () => {
            setSuggestions(null);
            setIsSuggestionDialogOpen(true);
            const result = await getSuggestions(diagram);
            if (result.error) {
                toast({
                    variant: 'destructive',
                    title: "Error getting suggestions",
                    description: result.error,
                });
                setIsSuggestionDialogOpen(false);
            } else if (result.suggestions) {
                setSuggestions(result.suggestions);
            }
        });
    }

    const { pending } = useFormStatus();

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Life Cycle Diagram Generator</h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Describe your library automation project, and we'll generate a life cycle diagram for you.
                </p>
            </div>

            <Card className="shadow-md">
                <form action={formAction}>
                    <CardHeader>
                        <CardTitle>Create Your Diagram</CardTitle>
                        <CardDescription>Start by describing your project or use one of our templates.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid w-full gap-1.5">
                            <Label htmlFor="prompt">Project Description</Label>
                            <Textarea
                                id="prompt"
                                name="prompt"
                                placeholder="e.g., 'A system for managing inter-library loans, including requests, shipping, and returns.'"
                                rows={5}
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                required
                                className="focus:ring-2 focus:ring-primary/50"
                            />
                            {formState?.fields?.prompt && <p className="text-sm font-medium text-destructive">{formState.fields.prompt}</p>}
                        </div>

                        <div>
                            <p className="text-sm font-medium text-muted-foreground mb-2">Or start with a template:</p>
                            <div className="flex flex-wrap gap-2">
                                {templates.map((template, index) => (
                                    <Button key={index} type="button" variant="outline" size="sm" onClick={() => setPrompt(template)}>
                                        Template {index + 1}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <SubmitButton />
                    </CardFooter>
                </form>
            </Card>

            {pending && (
                <Card className="shadow-md">
                    <CardHeader>
                        <CardTitle>Generating Diagram...</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center p-12">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    </CardContent>
                </Card>
            )}

            {formState.diagram && (
                <Card className="shadow-md">
                    <CardHeader>
                        <CardTitle>Generated Diagram</CardTitle>
                        <CardDescription>Here is the life cycle diagram based on your prompt. You can copy it or ask for improvements.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-72 w-full rounded-md border p-4 bg-muted/20">
                            <pre className="text-sm whitespace-pre-wrap font-code"><code>{formState.diagram}</code></pre>
                        </ScrollArea>
                    </CardContent>
                    <CardFooter className="gap-2 flex-wrap">
                        <Button variant="outline" onClick={() => handleCopy(formState.diagram!, 'diagram')}>
                            <Clipboard className="mr-2 h-4 w-4" /> Copy Diagram Text
                        </Button>
                        <Dialog open={isSuggestionDialogOpen} onOpenChange={setIsSuggestionDialogOpen}>
                            <DialogTrigger asChild>
                                <Button onClick={() => handleGetSuggestions(formState.diagram!)}>
                                    <Lightbulb className="mr-2 h-4 w-4" />
                                    Suggest Improvements
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-2xl">
                                <DialogHeader>
                                    <DialogTitle>Improvement Suggestions</DialogTitle>
                                    <DialogDescription>Here are some AI-powered suggestions to enhance your diagram.</DialogDescription>
                                </DialogHeader>
                                <div className="py-4">
                                    {isSuggestionLoading ? (
                                        <div className="flex items-center justify-center p-12">
                                            <Loader2 className="h-12 w-12 animate-spin text-primary" />
                                        </div>
                                    ) : (
                                        <ScrollArea className="h-72 max-h-[60vh] w-full rounded-md border p-4 bg-muted/20">
                                            <pre className="text-sm whitespace-pre-wrap font-code"><code>{suggestions}</code></pre>
                                        </ScrollArea>
                                    )}
                                </div>
                                <DialogFooter>
                                    <Button disabled={!suggestions} variant="outline" onClick={() => { handleCopy(suggestions || '', 'suggestions'); setIsSuggestionDialogOpen(false); }}>
                                        <Clipboard className="mr-2 h-4 w-4" /> Copy & Close
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </CardFooter>
                </Card>
            )}
        </div>
    );
}
