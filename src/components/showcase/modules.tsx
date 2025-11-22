import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Lightbulb, Database, Bot, BrainCircuit, BarChart, ScreenShare, FlaskConical, Users } from "lucide-react";

const modules = [
  {
    icon: Database,
    title: "Data Acquisition & Content Preparation",
    short: "Gathers and structures domain-specific knowledge to train the AI, ensuring relevance and accuracy.",
    long: "This foundational module is responsible for collecting, cleaning, and organizing educational content. By processing curated materials, it creates a robust knowledge base that allows the generative AI to provide contextually appropriate and accurate information, tailored to specific subjects like K-12 Chinese writing."
  },
  {
    icon: Bot,
    title: "Generative AI Integration",
    short: "The core AI engine that provides personalized feedback, examples, and instructional content.",
    long: "This module integrates a large language model to serve as the core intelligence of the framework. It's designed not just to generate text, but to do so in a pedagogically sound manner—offering scaffolds, hints, and explanations that align with the teacher's instructional goals. It conceptually handles all student-AI interactions."
  },
  {
    icon: BrainCircuit,
    title: "Self-Regulated Learning & Engagement",
    short: "Promotes student agency through goal-setting, reflection, and progress monitoring features.",
    long: "To foster student autonomy, this module provides tools for setting personal learning goals, reflecting on feedback, and tracking progress over time. It encourages students to take ownership of their learning journey, transforming them from passive recipients to active participants in their education."
  },
  {
    icon: ScreenShare,
    title: "Real-Time Feedback & Assessment",
    short: "Delivers immediate, constructive feedback on student work to guide improvement.",
    long: "This module analyzes student inputs in real-time to provide immediate, formative feedback. Instead of waiting for a teacher's review, students can instantly see suggestions for improvement, understand misconceptions, and iterate on their work, accelerating the learning cycle."
  },
  {
    icon: Users,
    title: "Teacher Support & AI Literacy",
    short: "Offers teachers insights into student progress and tools to customize AI behavior.",
    long: "Empowering the teacher is paramount. This module provides a dashboard for educators to monitor class-wide and individual student progress, identify common challenges, and gain insights into learning patterns. It also allows teachers to customize AI feedback rules to align with their specific lesson plans."
  },
  {
    icon: BarChart,
    title: "Visualization & Interaction",
    short: "User-friendly interfaces for students and teachers to interact with the system.",
    long: "This module focuses on the user experience, providing intuitive and accessible interfaces for both students and teachers. For students, this means a clear and engaging platform for learning. For teachers, it means straightforward dashboards and controls for managing their classrooms."
  },
  {
    icon: FlaskConical,
    title: "Evaluation & Continuous Improvement",
    short: "Collects data on system effectiveness to allow for ongoing refinement of the framework.",
    long: "To ensure the framework remains effective, this module gathers anonymized interaction data. It helps researchers and developers evaluate the AI's impact on learning outcomes, identify areas for improvement, and continuously refine the models and pedagogical strategies employed."
  }
];

export function Modules() {
  return (
    <section id="modules" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Core Modules
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The framework is composed of seven interconnected modules, each designed to support a specific aspect of the human-centered learning ecosystem.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {modules.map((module, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg hover:no-underline">
                  <div className="flex items-center gap-4">
                    <module.icon className="h-6 w-6 text-primary" />
                    <span>{module.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="flex justify-between items-start gap-4 pt-2">
                        <p className="text-muted-foreground flex-grow pr-4">{module.short}</p>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline" size="sm">Learn More</Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                <DialogTitle className="flex items-center gap-3">
                                    <module.icon className="h-5 w-5 text-primary" />
                                    {module.title}
                                </DialogTitle>
                                <DialogDescription className="pt-4 text-base text-foreground">
                                    {module.long}
                                </DialogDescription>
                                </DialogHeader>
                            </DialogContent>
                        </Dialog>
                    </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
