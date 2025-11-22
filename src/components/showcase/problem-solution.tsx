import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, XCircle } from "lucide-react";

export function ProblemSolution() {
  return (
    <section id="problem" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Problem Section */}
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">The Challenge</h2>
              <p className="mt-3 text-lg text-muted-foreground">Limitations of traditional learning models.</p>
            </div>
            <Card className="bg-destructive/5 border-destructive/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <XCircle className="h-6 w-6 text-destructive" />
                  <span>Existing System Limitations</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 list-inside">
                  <li className="flex items-start"><span className="text-destructive mr-2 mt-1 font-bold">●</span>Traditional models are often teacher-centered, limiting student agency.</li>
                  <li className="flex items-start"><span className="text-destructive mr-2 mt-1 font-bold">●</span>Feedback on complex tasks like writing is frequently delayed and not personalized.</li>
                  <li className="flex items-start"><span className="text-destructive mr-2 mt-1 font-bold">●</span>Lack of personalized scaffolding to support individual student learning paths.</li>
                  <li className="flex items-start"><span className="text-destructive mr-2 mt-1 font-bold">●</span>Generic educational tools often fail to adapt to specific domain knowledge.</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Solution Section */}
          <div className="space-y-6">
             <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">The Solution</h2>
              <p className="mt-3 text-lg text-muted-foreground">A human-centered generative AI framework.</p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Lightbulb className="h-6 w-6 text-primary" />
                  <span>Proposed System</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 list-inside">
                  <li className="flex items-start"><span className="text-primary mr-2 mt-1 font-bold">●</span>A framework that places teachers and students at the core of the learning process.</li>
                  <li className="flex items-start"><span className="text-primary mr-2 mt-1 font-bold">●</span>Integrates generative AI to provide real-time, personalized feedback and support.</li>
                  <li className="flex items-start"><span className="text-primary mr-2 mt-1 font-bold">●</span>Fosters self-regulated learning (SRL) skills like goal-setting and reflection.</li>
                  <li className="flex items-start"><span className="text-primary mr-2 mt-1 font-bold">●</span>Empowers teachers with AI literacy and tools to augment their instruction.</li>
                </ul>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}
