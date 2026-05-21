import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { engagement } from "@/data/content";

export function Engagement() {
  return (
    <section id="engagement" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="05"
          kicker="Engagement"
          title="협업은 이렇게 진행돼요"
          description="첫 통화부터 핸드오프까지, 예측 가능한 단계로 움직입니다."
        />

        <div className="mt-12 flex flex-col">
          {engagement.map((e, i) => (
            <Reveal key={e.step} delay={i * 60}>
              {i > 0 ? <Separator /> : null}
              <div className="grid grid-cols-[auto_1fr] items-start gap-4 py-6 sm:grid-cols-[auto_1fr_auto] sm:gap-6">
                <span className="grid size-9 place-items-center rounded-lg border border-border bg-background font-mono text-sm font-medium text-brand">
                  {e.step}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
                    {e.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {e.desc}
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className="col-start-2 h-7 px-3 font-mono text-[0.8rem] sm:col-start-3 sm:self-center"
                >
                  {e.duration}
                </Badge>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
