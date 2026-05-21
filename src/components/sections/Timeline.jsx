import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { timeline } from "@/data/content";

export function Timeline() {
  const last = timeline.length - 1;
  return (
    <section id="journey" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="10"
          kicker="Journey"
          title="여기까지 온 길"
          description="2019년 네 명으로 시작해, 지금은 제품의 모든 레이어를 다루는 팀이 되었습니다."
        />

        <div className="relative mt-14 max-w-2xl">
          {/* vertical rail — centered under the 14px dots */}
          <span
            aria-hidden
            className="absolute bottom-2 left-[7px] top-2 w-px bg-border"
          />
          <ol className="flex flex-col gap-9">
            {timeline.map((t, i) => (
              <Reveal
                as="li"
                key={t.year}
                delay={(i % 3) * 70}
                className="relative grid grid-cols-[auto_1fr] gap-5"
              >
                <span
                  className={cn(
                    "relative z-10 mt-1 size-3.5 rounded-full border-2 border-brand",
                    i === last ? "bg-brand" : "bg-background"
                  )}
                />
                <div className="flex flex-col gap-1 pb-1">
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                    {t.year}
                  </span>
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                    {t.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
