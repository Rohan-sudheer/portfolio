import RevealOnScroll from "./RevealOnScroll";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({ eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <RevealOnScroll className={cn("mb-16", align === "center" ? "text-center" : "text-left")}>
      <span className="text-sm font-medium tracking-[0.2em] uppercase text-accent-400">{eyebrow}</span>
      <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">{title}</h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg text-muted leading-relaxed",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          )}
        >
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}
