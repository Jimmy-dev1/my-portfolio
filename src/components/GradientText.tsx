import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Gradient = "primary" | "secondary" | "accent";

const gradients: Record<Gradient, string> = {
  primary: "bg-gradient-primary",
  secondary: "bg-gradient-secondary",
  accent: "bg-gradient-accent",
};

interface GradientTextProps {
  gradient?: Gradient;
  className?: string;
  children: ReactNode;
}

const GradientText = ({ gradient = "primary", className, children }: GradientTextProps) => (
  <span className={cn(gradients[gradient], "bg-clip-text text-transparent", className)}>
    {children}
  </span>
);

export default GradientText;
