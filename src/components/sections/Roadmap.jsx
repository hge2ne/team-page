import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { roadmap } from "@/data/content";

export function Roadmap() {
  return (
    <section id="roadmap" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="11"
          kicker="Roadmap"
          title="우리가 향하는 곳"
          description="지나온 길만큼, 앞으로 갈 방향도 분명합니다. 지금 집중하는 것들입니다."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {roadmap.map((r, i) => (
            <Reveal key={r.horizon} delay={i * 90}>
              <Card className="group h-full ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-brand/40">
                <div className="flex h-full flex-col gap-3 p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="size-1.5 rounded-full bg-brand" />
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                      {r.horizon}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                    {r.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {r.desc}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
