
"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/context/i18n-provider";
import { useState, useTransition } from "react";
import { generateReferenceAction } from "@/app/actions";
import { Loader2, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function EReference() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [generatedReference, setGeneratedReference] = useState<string | null>(null);

  const formSchema = z.object({
    fullName: z.string().min(2, { message: t('form-validation-min-2') }),
    referenceType: z.enum(["study_place", "work_place", "archive"]),
    details: z.string().optional(),
  });

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      referenceType: "study_place",
      details: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    startTransition(async () => {
      const result = await generateReferenceAction(data);
      if (result.error) {
        toast({
          variant: "destructive",
          title: t("error"),
          description: result.error,
        });
        setGeneratedReference(null);
      } else if (result.reference) {
        toast({
          title: t('reference-generated-success-title'),
          description: t('reference-generated-success-description'),
        });
        setGeneratedReference(result.reference);
      }
    });
  };

  const handleDownload = () => {
    if (!generatedReference) return;
    const blob = new Blob([generatedReference], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "reference.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline">{t('e-reference-creation-title')}</CardTitle>
        <CardDescription>{t('e-reference-creation-description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('full-name')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('full-name-placeholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="referenceType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('reference-type')}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={t('reference-type-placeholder')} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="study_place">{t('study-place-reference')}</SelectItem>
                      <SelectItem value="work_place">{t('work-place-reference')}</SelectItem>
                      <SelectItem value="archive">{t('archive-reference')}</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    {t('reference-type-description')}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('additional-details')}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t('additional-details-placeholder')}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    {t('additional-details-description')}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('generating-reference')}
                </>
              ) : (
                t('generate-reference')
              )}
            </Button>
          </form>
        </Form>

        {generatedReference && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-2">{t('generated-reference-title')}</h3>
            <Card>
              <CardContent className="p-4">
                <pre className="text-sm whitespace-pre-wrap font-code bg-muted/20 p-4 rounded-md max-h-60 overflow-y-auto">{generatedReference}</pre>
              </CardContent>
              <CardFooter>
                 <Button onClick={handleDownload}>
                    <Download className="mr-2 h-4 w-4" />
                    {t('download-reference')}
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
