import { Rocket, Repeat, Compass, Users } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { services } from "@/data/content";

const iconMap = { Rocket, Repeat, Compass, Users };

export function Services() {
  return (
    <section id="services" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="03"
          kicker="Services"
          title="함께할 수 있는 일"
          description="제품을 새로 만들든, 무거워진 것을 다시 짜든 — 단계에 맞는 방식으로 합류합니다."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 2) * 90}>
                <Card className="group h-full ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-brand/40">
                  <div className="flex h-full flex-col gap-4 p-7 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-lg border border-border bg-background text-brand transition-colors group-hover:border-brand/40 group-hover:bg-brand-muted">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                        {s.en}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {s.deliverables.map((d) => (
                        <Badge key={d} variant="outline" className="font-mono">
                          {d}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
