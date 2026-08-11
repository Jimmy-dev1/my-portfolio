import type { ReactNode } from "react";
import GradientText, { type Gradient } from "@/components/GradientText";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export const Section = ({ id, className, children }: SectionProps) => (
  <section id={id} className={cn("py-20", className)}>
    <div className="container mx-auto px-4">{children}</div>
  </section>
);

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  gradient?: Gradient;
}

export const SectionHeading = ({ title, subtitle, gradient = "primary" }: SectionHeadingProps) => (
  <div className="text-center mb-16">
    <h2 className="text-4xl md:text-5xl font-bold mb-4">
      <GradientText gradient={gradient}>{title}</GradientText>
    </h2>
    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
  </div>
);
