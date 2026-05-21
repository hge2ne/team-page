import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { skillGroups } from "@/data/content";

export function Skills() {
  return (
    <section id="skills" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="12"
          kicker="Skills"
          title="우리가 매일 쓰는 도구들"
          description="유행을 좇기보다, 운영해 본 기술로 검증된 결과를 만듭니다."
        />

        <div className="mt-12 flex flex-col">
          {skillGroups.map((g, i) => (
            <Reveal key={g.label} delay={i * 60}>
              {i > 0 ? <Separator /> : null}
              <div className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-[200px_1fr] sm:gap-8">
                <div className="flex items-center gap-2.5">
                  <span className="size-1.5 rounded-full bg-brand" />
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                    {g.label}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {g.items.map((item) => (
                    <Badge
                      key={item}
                      variant="secondary"
                      className="h-7 px-3 font-mono text-[0.8rem] font-medium transition-colors hover:bg-brand hover:text-brand-foreground"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
