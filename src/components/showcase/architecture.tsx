import { Card } from "@/components/ui/card";
import { ArchitectureDiagram } from "./architecture-diagram";

export function Architecture() {
  return (
    <section id="architecture" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Framework Architecture
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our framework is built on a human-in-the-loop model, ensuring that AI serves as a tool to augment, not replace, the crucial roles of teachers and students.
          </p>
        </div>
        <div className="mt-12">
            <Card className="p-4 sm:p-8">
                <ArchitectureDiagram className="w-full h-auto" />
            </Card>
        </div>
      </div>
    </section>
  );
}
