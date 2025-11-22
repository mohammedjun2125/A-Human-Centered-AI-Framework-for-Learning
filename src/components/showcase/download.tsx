import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DownloadCloud } from "lucide-react";
import Link from "next/link";

export function Download() {
  return (
    <section id="download" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <Card className="p-8 sm:p-12">
            <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
                Get the Full Paper
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Download the complete research paper to explore the framework, methodology, and case study results in detail.
            </p>
            <div className="mt-8">
                <Button asChild size="lg">
                <Link 
                    href="/A_Human-Centered_Learning_and_Teaching_Framework_Using_Generative_Artificial_Intelligence_for_Self-Regulated_Learning_Development_Through_Domain_Knowledge_Learning_in_K12_Sett.docx" 
                    download
                    >
                    <DownloadCloud className="mr-2 h-5 w-5" />
                    Download .DOCX
                </Link>
                </Button>
            </div>
            </div>
        </Card>
      </div>
    </section>
  );
}
