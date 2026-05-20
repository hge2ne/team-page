import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { team, ticker } from "@/data/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border"
    >
      {/* dotted backdrop + soft accent glow */}
      <div className="bg-dotgrid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(120%_80%_at_50%_0%,#000_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24 lg:pt-44">
        <Reveal className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 py-1.5 pl-2 pr-3.5 text-xs font-medium text-muted-foreground backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          {team.availability}
        </Reveal>

        <h1 className="font-heading max-w-4xl text-pretty text-[clamp(2.5rem,7vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-foreground">
          <Reveal as="span" className="block">
            {team.heroLead}
          </Reveal>
          <Reveal as="span" delay={90} className="block">
            <span className="text-brand">{team.heroAccent}</span> {team.heroTail}
          </Reveal>
        </h1>

        <Reveal
          as="p"
          delay={180}
          className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {team.heroSub}
        </Reveal>

        <Reveal delay={260} className="mt-9 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="h-11 px-5 text-sm">
            <a href="#work">
              프로젝트 보기
              <ArrowUpRight data-icon="inline-end" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-11 px-5 text-sm">
            <a href="#team">팀 만나기</a>
          </Button>
        </Reveal>

        {/* quick facts */}
        <Reveal
          delay={340}
          className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground"
        >
          {[
            ["기반", team.location],
            ["구성", "엔지니어 6인"],
            ["함께한 해", "2019 — 현재"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-foreground/40">
                {k}
              </span>
              <span className="font-medium text-foreground">{v}</span>
            </div>
          ))}
          <a
            href="#about"
            className="ml-auto hidden items-center gap-1.5 text-foreground/70 transition-colors hover:text-brand sm:flex"
          >
            아래로 스크롤
            <ArrowDown className="size-4 animate-bounce" />
          </a>
        </Reveal>
      </div>

      {/* tech ticker */}
      <div className="relative flex overflow-hidden border-t border-border bg-muted/30 py-4 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {[...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="font-mono text-sm font-medium uppercase tracking-wide text-muted-foreground"
            >
              {t}
              <span className="ml-10 text-brand/50">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
