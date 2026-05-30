import { cn } from "@/lib/utils";

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
}

export function TypographyH2({ children, className }: TypographyProps) {
  return (
    <h2 className={cn("text-4xl text-center font-normal", className)}>
      {children}
    </h2>
  );
}

export function TypographyH4({ children, className }: TypographyProps) {
  return (
    <h4 className={cn("text-2xl text-center font-normal", className)}>
      {children}
    </h4>
  );
}
