import { Code, Palette, FileText, Gauge, Workflow, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { deliverables } from "@/data/content";

const iconMap = { Code, Palette, FileText, Gauge, Workflow, BookOpen };

export function Deliverables() {
  return (
    <section id="deliverables" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="07"
          kicker="Deliverables"
          title="협업이 끝나면 남는 것"
          description="화면만 넘기지 않습니다. 다음 사람이 이어받을 수 있는 자산을 함께 드립니다."
        />

        <div className="mt-14 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {deliverables.map((d, i) => {
            const Icon = iconMap[d.icon];
            return (
              <Reveal
                key={d.title}
                delay={(i % 2) * 80}
                className="flex items-start gap-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-background text-brand">
                  <Icon className="size-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
                    {d.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {d.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
