import {
  MessageSquare,
  GitPullRequest,
  Presentation,
  FileText,
  BellRing,
  GraduationCap,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { principles } from "@/data/content";

const iconMap = {
  MessageSquare,
  GitPullRequest,
  Presentation,
  FileText,
  BellRing,
  GraduationCap,
};

export function Culture() {
  return (
    <section id="culture" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="09"
          kicker="Culture"
          title="이렇게 일합니다"
          description="좋은 제품은 좋은 습관에서 나온다고 믿습니다. 우리가 매일 지키는 약속들입니다."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => {
            const Icon = iconMap[p.icon];
            return (
              <Reveal key={p.title} delay={(i % 3) * 80}>
                <Card className="group h-full ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-brand/40">
                  <div className="flex h-full flex-col gap-3.5 p-6">
                    <span className="grid size-10 place-items-center rounded-lg border border-border bg-background text-brand transition-colors group-hover:border-brand/40 group-hover:bg-brand-muted">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.desc}
                    </p>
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
