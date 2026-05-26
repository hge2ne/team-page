import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/content";

export function Work() {
  return (
    <section id="work" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="13"
          kicker="Work"
          title="함께 만든 결과들"
          description="아이디어 검증부터 대규모 운영까지, 단계마다 다른 문제를 풀어왔습니다. 카드를 누르면 상세 케이스를 확인할 수 있습니다."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 90}>
              <Link
                to={`/work/${p.slug}`}
                aria-label={`${p.name} 케이스 보기`}
                className="block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Card className="group relative h-full justify-between gap-8 p-7 ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-brand/40 sm:p-8">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                        <span className="text-brand">{p.category}</span>
                        <span className="text-muted-foreground">{p.year}</span>
                      </div>
                      <ArrowUpRight className="size-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                    </div>
                    <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                      {p.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {p.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <Badge key={t} variant="outline" className="font-mono">
                          {t}
                        </Badge>
                      ))}
                    </div>
                    <span className="font-mono text-xs font-medium text-foreground">
                      {p.metric}
                    </span>
                  </div>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
