import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowDown, Download } from "lucide-react";

export function Hero() {
  return (
    <section id="overview" className="relative py-24 sm:py-32 md:py-40">
        <div className="absolute inset-0 bg-secondary opacity-50"></div>
        <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
                A Human-Centered AI Framework for Learning
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
                Fostering self-regulated learning and deeper understanding through a synergistic partnership between teachers, students, and generative AI.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button asChild size="lg">
                    <Link 
                        href="/A_Human-Centered_Learning_and_Teaching_Framework_Using_Generative_Artificial_Intelligence_for_Self-Regulated_Learning_Development_Through_Domain_Knowledge_Learning_in_K12_Sett.docx" 
                        download
                    >
                        <Download className="mr-2 h-5 w-5" />
                        Download Full Paper
                    </Link>
                </Button>
                <Button asChild variant="ghost">
                    <Link href="#problem">
                        Learn More <ArrowDown className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
            </div>
        </div>
    </section>
  );
}
