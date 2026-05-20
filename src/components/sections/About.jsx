import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Separator } from "@/components/ui/separator";
import { aboutManifesto, aboutValues, stats } from "@/data/content";

export function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="01"
          kicker="About"
          title="화면 뒤의 시스템까지 책임지는 팀"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* manifesto */}
          <div className="flex flex-col gap-6">
            {aboutManifesto.map((line, i) => (
              <Reveal
                key={i}
                as="p"
                delay={i * 80}
                className="font-heading text-pretty text-xl font-medium leading-snug tracking-tight text-foreground sm:text-2xl"
              >
                {line}
              </Reveal>
            ))}
          </div>

          {/* values */}
          <div className="flex flex-col">
            {aboutValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                {i > 0 ? <Separator className="my-6" /> : null}
                <div className="flex gap-4">
                  <span className="font-mono text-sm text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {v.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* stats */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 70}
              className="flex flex-col gap-1 bg-background p-6 sm:p-8"
            >
              <span className="font-heading text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
                {s.value}
                <span className="text-brand">{s.suffix}</span>
              </span>
              <span className="text-sm text-muted-foreground">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
