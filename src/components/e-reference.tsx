import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText } from "lucide-react";

export function EReference() {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline">E-Reference Creation</CardTitle>
        <CardDescription>Manage electronic references for DYYu (MFC).</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-lg bg-muted/30">
            <FileText className="h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-semibold font-headline">Feature Under Development</h3>
            <p className="mt-2 text-muted-foreground">
                This section will allow you to create and manage electronic references.
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
