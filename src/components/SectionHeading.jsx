import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

// Shared section header: monospace index + accent kicker + large title.
export function SectionHeading({ index, kicker, title, description, className }) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <Reveal className="flex items-center gap-3">
        <span className="font-mono text-xs tracking-widest text-muted-foreground">
          {index}
        </span>
        <span className="h-px w-8 bg-border" />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
          {kicker}
        </span>
      </Reveal>
      <Reveal
        as="h2"
        delay={60}
        className="font-heading max-w-2xl text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl"
      >
        {title}
      </Reveal>
      {description ? (
        <Reveal
          as="p"
          delay={120}
          className="max-w-xl text-base leading-relaxed text-muted-foreground"
        >
          {description}
        </Reveal>
      ) : null}
    </div>
  );
}
