import { Award } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Separator } from "@/components/ui/separator";
import { recognition, featuredIn } from "@/data/content";

export function Recognition() {
  return (
    <section id="recognition" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="17"
          kicker="Recognition"
          title="받은 인정"
          description="자랑하려는 건 아니지만, 바깥에서도 알아봐 주셨습니다."
        />

        <div className="mt-12 flex flex-col">
          {recognition.map((r, i) => (
            <Reveal key={r.title} delay={i * 60}>
              {i > 0 ? <Separator /> : null}
              <div className="flex items-center gap-4 py-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-background text-brand">
                  <Award className="size-4" />
                </span>
                <span className="w-12 shrink-0 font-mono text-xs font-medium uppercase tracking-[0.15em] text-brand">
                  {r.year}
                </span>
                <h3 className="flex-1 font-heading text-base font-semibold tracking-tight text-foreground">
                  {r.title}
                </h3>
                <span className="hidden shrink-0 font-mono text-xs text-muted-foreground sm:block">
                  {r.issuer}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Featured in
          </span>
          {featuredIn.map((f) => (
            <span
              key={f}
              className="font-heading text-base font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {f}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
