import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { impact } from "@/data/content";

export function Impact() {
  return (
    <section id="impact" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="15"
          kicker="Impact"
          title="데이터로 보는 임팩트"
          description="규모가 아니라 관계의 질로 증명합니다. 오래, 다시 함께하는 분들의 숫자입니다."
        />

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
          {impact.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 70}
              className="flex flex-col gap-1.5 bg-background p-6 sm:p-8"
            >
              <span className="font-heading text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
                {s.value}
                <span className="text-brand">{s.suffix}</span>
              </span>
              <span className="text-sm font-medium text-foreground">{s.label}</span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {s.sub}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
