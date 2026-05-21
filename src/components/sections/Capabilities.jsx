import {
  Landmark,
  ShoppingCart,
  HeartPulse,
  Database,
  Radio,
  Building2,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { capabilities } from "@/data/content";

const iconMap = { Landmark, ShoppingCart, HeartPulse, Database, Radio, Building2 };

export function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="04"
          kicker="Capabilities"
          title="깊이 있게 다뤄온 도메인"
          description="기술만 나열하지 않습니다. 실제로 운영해 본 영역에서 더 빠르고 단단합니다."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => {
            const Icon = iconMap[c.icon];
            return (
              <Reveal key={c.domain} delay={(i % 3) * 80}>
                <Card className="group h-full ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-brand/40">
                  <div className="flex h-full flex-col gap-3.5 p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-lg border border-border bg-background text-brand transition-colors group-hover:border-brand/40 group-hover:bg-brand-muted">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                        {c.en}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                      {c.domain}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {c.desc}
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
