import { Check, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { plans } from "@/data/content";

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="18"
          kicker="Pricing"
          title="협업 플랜"
          description="프로젝트의 모양에 맞춰 고릅니다. 정확한 금액은 범위를 듣고 제안드립니다."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <Card
                className={cn(
                  "h-full transition-all duration-300 hover:-translate-y-1",
                  p.popular
                    ? "ring-2 ring-brand/50 hover:ring-brand"
                    : "ring-foreground/10 hover:ring-2 hover:ring-brand/40"
                )}
              >
                <div className="flex h-full flex-col gap-5 p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                        {p.en}
                      </span>
                      <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
                        {p.name}
                      </h3>
                    </div>
                    {p.popular ? (
                      <Badge className="font-mono">추천</Badge>
                    ) : null}
                  </div>

                  <p className="font-mono text-sm text-muted-foreground">{p.note}</p>

                  <ul className="flex flex-col gap-2.5">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm text-foreground"
                      >
                        <Check className="size-4 shrink-0 text-brand" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    size="lg"
                    variant={p.popular ? "default" : "outline"}
                    className="mt-auto h-11 w-full"
                  >
                    <a href="#contact">
                      상담 문의
                      <ArrowUpRight data-icon="inline-end" />
                    </a>
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
