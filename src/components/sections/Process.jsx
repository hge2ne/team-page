import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { processSteps } from "@/data/content";

export function Process() {
  return (
    <section id="process" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="06"
          kicker="Process"
          title="문제부터 운영까지, 네 단계로"
          description="아이디어를 가장 빠른 길로 제품까지 끌고 가되, 각 단계마다 측정으로 검증합니다."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <Reveal key={s.index} delay={(i % 4) * 80}>
              <Card className="group h-full ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-brand/40">
                <div className="flex h-full flex-col gap-4 p-6 sm:p-7">
                  <div className="flex items-baseline justify-between">
                    <span className="font-heading text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                      {s.index}
                    </span>
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                      {s.en}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                  <ul className="mt-auto flex flex-col gap-2 pt-2">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-2.5 text-sm text-muted-foreground"
                      >
                        <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
