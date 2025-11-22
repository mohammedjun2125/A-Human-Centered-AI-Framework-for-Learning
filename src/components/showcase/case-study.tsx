'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { CheckCircle2, BookOpen, Users, Award } from "lucide-react";

const outcomes = [
    { icon: Award, text: "Increased teacher confidence and literacy in using AI tools for instruction." },
    { icon: Users, text: "Improved student engagement and motivation in Chinese language writing." },
    { icon: BookOpen, text: "Higher quality of student writing, showing better structure and creativity." },
];

export function CaseStudy() {
    const [pdHours, setPdHours] = useState([30]);

    const getPdPhase = (hours: number) => {
        if (hours <= 15) return { name: "Phase 1: Foundation & Theory", color: "bg-accent" };
        if (hours <= 45) return { name: "Phase 2: Hands-on Practice", color: "bg-primary" };
        return { name: "Phase 3: Classroom Integration", color: "bg-green-500" };
    }
    
    const phase = getPdPhase(pdHours[0]);

  return (
    <section id="case-study" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Case Study & Teacher Development
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The framework was validated through a case study in a K-12 setting and a comprehensive professional development program for teachers.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-3">
                <Card className="h-full">
                    <CardHeader>
                        <CardTitle>K-12 Chinese Language Writing Study</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                            A study was conducted to evaluate the framework's impact on student writing skills and self-regulated learning in a K-12 Chinese language course.
                        </p>
                        <h4 className="font-semibold">Key Outcomes:</h4>
                        <ul className="space-y-4">
                            {outcomes.map((outcome, index) => (
                                <li key={index} className="flex items-start">
                                    <outcome.icon className="h-5 w-5 text-primary flex-shrink-0 mt-1 mr-3" />
                                    <span>{outcome.text}</span>
                                </li>
                            ))}
                        </ul>
                         <p className="text-sm font-medium pt-4">
                            The results highlighted the importance of the human-in-the-loop approach, proving that teacher guidance combined with AI support is critical for successful educational integration.
                        </p>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card className="h-full">
                    <CardHeader>
                        <CardTitle>60-Hour Professional Development</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col justify-center h-full pt-4 space-y-8">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold">Program Timeline</h4>
                                <span className="text-sm font-bold text-primary">{pdHours[0]} / 60 hours</span>
                            </div>
                            <Slider
                                defaultValue={pdHours}
                                max={60}
                                step={1}
                                onValueChange={setPdHours}
                                aria-label="Professional Development Timeline"
                            />
                             <div className="flex justify-between text-xs text-muted-foreground mt-2">
                                <span>0h</span>
                                <span>30h</span>
                                <span>60h</span>
                            </div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-secondary">
                            <p className="font-semibold">Current Phase:</p>
                            <div className="flex items-center justify-center gap-2 mt-1">
                                <span className={`w-3 h-3 rounded-full ${phase.color}`}></span>
                                <p className="text-lg font-bold">{phase.name}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </section>
  );
}
