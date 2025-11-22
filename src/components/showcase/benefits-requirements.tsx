import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Cpu, MonitorSmartphone, Wifi } from "lucide-react";

const advantages = [
    "Enables personalized learning pathways and content at scale.",
    "Provides students with immediate, actionable, and constructive feedback.",
    "Develops critical self-regulated learning (SRL) skills for lifelong success.",
    "Empowers teachers with AI literacy and reduces administrative workload.",
    "Fosters a collaborative and engaging learning environment."
];

const requirements = [
    {
        icon: MonitorSmartphone,
        title: "Hardware",
        text: "A modern web browser on a desktop, laptop, or tablet.",
    },
    {
        icon: Wifi,
        title: "Connectivity",
        text: "An internet connection for accessing the web-based platform.",
    },
    {
        icon: Cpu,
        title: "Teacher Training",
        text: "Completion of the 60-hour professional development program.",
    },
];

export function BenefitsRequirements() {
  return (
    <section id="benefits" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
                    Advantages & Impact
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    The framework is designed to create significant positive outcomes for both students and educators.
                </p>
            </div>
            <Card>
                <CardContent className="pt-6">
                    <ul className="space-y-4">
                    {advantages.map((advantage, index) => (
                        <li key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1 mr-3" />
                        <span>{advantage}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
             <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
                    System Requirements
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    The proposed system is designed to be accessible with standard modern technology.
                </p>
            </div>
            <div className="space-y-4">
                {requirements.map((req) => (
                    <Card key={req.title}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-base font-medium">{req.title}</CardTitle>
                            <req.icon className="w-5 h-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{req.text}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
