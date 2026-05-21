import { GitPullRequest, ShieldCheck, Activity, FileCheck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { guarantees } from "@/data/content";

const iconMap = { GitPullRequest, ShieldCheck, Activity, FileCheck };

export function Quality() {
  return (
    <section id="quality" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="08"
          kicker="Quality & Security"
          title="안심하고 맡길 수 있도록"
          description="빠르게 만들되, 운영과 보안에서 타협하지 않습니다."
        />

        <Reveal className="mt-12 overflow-hidden rounded-2xl border border-border">
          {guarantees.map((g, i) => {
            const Icon = iconMap[g.icon];
            return (
              <div
                key={g.label}
                className={
                  "grid grid-cols-[auto_1fr] items-center gap-4 p-5 sm:grid-cols-[auto_200px_1fr] sm:gap-6 sm:p-6" +
                  (i > 0 ? " border-t border-border" : "")
                }
              >
                <span className="grid size-10 place-items-center rounded-lg border border-border bg-background text-brand">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-base font-semibold tracking-tight text-foreground">
                  {g.label}
                </h3>
                <p className="col-span-2 text-sm leading-relaxed text-muted-foreground sm:col-span-1">
                  {g.value}
                </p>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
