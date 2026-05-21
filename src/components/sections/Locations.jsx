import { MapPin, Globe } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { locations } from "@/data/content";

export function Locations() {
  const { hq, remote } = locations;
  return (
    <section id="locations" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="19"
          kicker="Locations"
          title="어디서 일하나요"
          description="서울에 거점을 두되, 일은 어디서든. 비동기를 기본으로 움직입니다."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Reveal className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-7 sm:p-8">
            <span className="grid size-11 place-items-center rounded-lg border border-border bg-background text-brand">
              <MapPin className="size-5" />
            </span>
            <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {hq.city}
            </h3>
            <p className="font-mono text-sm text-muted-foreground">{hq.detail}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{hq.note}</p>
          </Reveal>

          <Reveal
            delay={90}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-7 sm:p-8"
          >
            <span className="grid size-11 place-items-center rounded-lg border border-border bg-background text-brand">
              <Globe className="size-5" />
            </span>
            <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {remote.title}
            </h3>
            <p className="font-mono text-sm text-muted-foreground">{remote.detail}</p>
            <ul className="flex flex-col gap-2 pt-1">
              {remote.points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2.5 text-sm text-muted-foreground"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
