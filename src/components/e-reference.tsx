import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { useI18n } from "@/context/i18n-provider";

export function EReference() {
  const { t } = useI18n();
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline">{t('e-reference-creation-title')}</CardTitle>
        <CardDescription>{t('e-reference-creation-description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg bg-muted/30">
            <FileText className="h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-semibold font-headline">{t('feature-under-development')}</h3>
            <p className="mt-2 text-muted-foreground">
                {t('feature-under-development-description')}
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
