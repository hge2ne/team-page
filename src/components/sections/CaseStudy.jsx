import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { caseStudy } from "@/data/content";

const blocks = [
  { label: "도전", key: "challenge" },
  { label: "해결", key: "approach" },
  { label: "결과", key: "result" },
];

export function CaseStudy() {
  return (
    <section id="case-study" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="14"
          kicker="Case Study"
          title="한 프로젝트를 깊게 들여다보면"
          description="카드 한 장으로는 다 못 담는 이야기. 대표 사례 한 건을 처음부터 끝까지 풀었습니다."
        />

        <Reveal className="mt-14 overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-foreground/5">
          <div className="flex flex-col gap-6 border-b border-border p-7 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                <span className="text-brand">{caseStudy.category}</span>
                <span className="text-muted-foreground">{caseStudy.year}</span>
              </div>
              <h3 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
                {caseStudy.name}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {caseStudy.tags.map((t) => (
                <Badge key={t} variant="outline" className="font-mono">
                  {t}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid gap-8 p-7 sm:p-8 md:grid-cols-3">
            {blocks.map((b) => (
              <div key={b.key} className="flex flex-col gap-2.5">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                  {b.label}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {caseStudy[b.key]}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-px border-t border-border bg-border lg:grid-cols-4">
            {caseStudy.metrics.map((m) => (
              <div key={m.label} className="flex flex-col gap-1 bg-card p-6 sm:p-7">
                <span className="font-heading text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                  {m.value}
                </span>
                <span className="text-sm text-muted-foreground">{m.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
