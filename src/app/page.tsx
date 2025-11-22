import { Header } from '@/components/showcase/header';
import { Hero } from '@/components/showcase/hero';
import { ProblemSolution } from '@/components/showcase/problem-solution';
import { Architecture } from '@/components/showcase/architecture';
import { Modules } from '@/components/showcase/modules';
import { CaseStudy } from '@/components/showcase/case-study';
import { BenefitsRequirements } from '@/components/showcase/benefits-requirements';
import { Contact } from '@/components/showcase/contact';
import { Footer } from '@/components/showcase/footer';
import { Download } from '@/components/showcase/download';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProblemSolution />
        <Architecture />
        <Modules />
        <CaseStudy />
        <BenefitsRequirements />
        <Download />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
