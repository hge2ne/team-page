import { Check } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { compareCriteria } from "@/data/content";

const col = "px-3 py-4 text-center sm:px-5";

export function WhyMAEKr() {
  return (
    <section id="why" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="02"
          kicker="Why MAEKr"
          title="왜 MAEKr일까요"
          description="외주 에이전시나 프리랜서와 무엇이 다른지, 솔직하게 비교했습니다."
        />

        <Reveal className="mt-12 overflow-hidden rounded-2xl border border-border text-xs sm:text-sm">
          {/* header */}
          <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr] bg-muted/40">
            <div className={col + " text-left font-mono uppercase tracking-widest text-muted-foreground"}>
              기준
            </div>
            <div className={col + " bg-brand-muted font-heading font-semibold text-brand"}>
              MAEKr
            </div>
            <div className={col + " font-medium text-muted-foreground"}>에이전시</div>
            <div className={col + " font-medium text-muted-foreground"}>프리랜서</div>
          </div>

          {compareCriteria.map((r) => (
            <div
              key={r.label}
              className="grid grid-cols-[1.2fr_1fr_1fr_1fr] border-t border-border"
            >
              <div className={col + " text-left font-medium text-foreground"}>
                {r.label}
              </div>
              <div className={col + " flex items-center justify-center gap-1.5 bg-brand-muted/50 font-medium text-foreground"}>
                <Check className="size-3.5 shrink-0 text-brand" />
                {r.maekr}
              </div>
              <div className={col + " text-muted-foreground"}>{r.agency}</div>
              <div className={col + " text-muted-foreground"}>{r.freelancer}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
