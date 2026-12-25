import Link from "next/link";
import { Divide, Equal, Minus, Plus, X } from "lucide-react";

import { HeroArt } from "@/components/art/hero";
import { Logo } from "@/components/art/logo";
import { StepAnswer } from "@/components/art/step-answer";
import { StepLearn } from "@/components/art/step-learn";
import { StepWatch } from "@/components/art/step-watch";
import { Bento, BentoCard, Section } from "@/components/landing/bento";
import { Closing } from "@/components/landing/closing";
import { HeroFrame } from "@/components/landing/hero-frame";
import { MotionRoot } from "@/components/landing/motion-root";
import { Nav } from "@/components/landing/nav";
import { buttonVariants } from "@/components/ui/button";
import { ThreeCards, type Card } from "@/components/ui/three-cards";
import { exampleNamed, type ExampleName } from "@/lib/examples";

const steps: Card[] = [
  {
    name: "Type your answer",
    description: "Bring a maths question or an equation. Type it or take a photo.",
    image: <StepAnswer className="w-full" />,
    featured: true,
  },
  { name: "Watch it play out", description: "Your answer runs the scene, so you see what it does.", image: <StepWatch className="w-full" /> },
  { name: "Learn from the dog", description: "It says what went wrong, then gives you new numbers to try.", image: <StepLearn className="w-full" /> },
];

const sums: { name: string; icon: React.ReactNode; example: ExampleName }[] = [
  { name: "Add", icon: <Plus />, example: "balloons" },
  { name: "Subtract", icon: <Minus />, example: "bike" },
  { name: "Multiply", icon: <X />, example: "train" },
  { name: "Divide", icon: <Divide />, example: "frog" },
  { name: "Algebra", icon: <Equal />, example: "scale" },
];

export default function Page() {
  return (
    <MotionRoot>
      <Nav />
      <main>
        <HeroFrame title={["Get it wrong.", "Then get it right forever."]} lede="The tutor that preps you on your wrong answers.">
          <HeroArt className="w-full" />
        </HeroFrame>
        <Section id="how" title="How it works">
          <ThreeCards cards={steps} />
        </Section>
        <Section id="bring" title="What you can bring">
          <Bento className="sm:grid-cols-2 lg:grid-cols-3">
            {sums.map(({ name, icon, example }) => (
              <BentoCard key={name} title={name} body={exampleNamed(example)?.question}>
                <Link href={`/app?example=${example}`} className={buttonVariants({ variant: "highlight", className: "self-start" })}>
                  <span aria-hidden="true">{icon}</span>
                  Try this one
                  <span className="sr-only">: {name}</span>
                </Link>
              </BentoCard>
            ))}
            <BentoCard title="More soon" tone="yellow" body="These topics work right now, and so do fractions and percents. We are adding more soon." />
          </Bento>
        </Section>
        <div className="pt-24">
          <Closing title="Which one did you get wrong?" />
        </div>
      </main>
      <footer className="mx-auto flex w-full max-w-[1312px] flex-wrap items-center justify-between gap-4 border-t border-border px-4 py-8 text-sm text-muted sm:px-6">
        <Logo className="h-7 w-auto" />
        <p>Pawlearn uses AI to read your question. Check the numbers it shows you.</p>
      </footer>
    </MotionRoot>
  );
}
