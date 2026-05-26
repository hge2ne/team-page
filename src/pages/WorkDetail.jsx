import { Link, useParams } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ImageIcon,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, team } from "@/data/content";

function NotFound() {
  return (
    <main>
      <section className="border-b border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-32 sm:px-8 lg:py-44">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
            404 / Not Found
          </span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            그 프로젝트는 못 찾았어요.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            주소가 바뀌었거나 아직 공개되지 않은 케이스일 수 있습니다. 전체 작업
            목록에서 다시 찾아 주세요.
          </p>
          <div>
            <Button asChild>
              <Link to="/#work">
                전체 작업 보기
                <ArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

function Breadcrumb({ category, year, name }) {
  return (
    <div className="border-b border-border pt-16">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-5 py-4 sm:px-8">
        <Link
          to="/#work"
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-brand"
        >
          <ChevronLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to Work
        </Link>
        <span className="font-mono text-[11px] text-border">/</span>
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand">
          {category}
        </span>
        <span className="font-mono text-[11px] text-border">/</span>
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {year}
        </span>
        <span className="hidden font-mono text-[11px] text-border sm:inline">
          /
        </span>
        <span className="hidden font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/70 sm:inline">
          {name}
        </span>
      </div>
    </div>
  );
}

function HeroBlock({ project }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="bg-dotgrid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(120%_80%_at_50%_0%,#000_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-32 right-[-12%] size-[520px] rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-widest text-muted-foreground">
            01
          </span>
          <span className="h-px w-8 bg-border" />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
            Project Detail
          </span>
        </Reveal>

        <div className="mt-6 grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
          <div className="flex flex-col gap-7">
            <Reveal
              as="h1"
              delay={60}
              className="font-heading max-w-3xl text-pretty text-[clamp(2.25rem,6.5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-foreground"
            >
              {project.name}
            </Reveal>
            <Reveal
              as="p"
              delay={120}
              className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {project.summary}
            </Reveal>

            <Reveal delay={180} className="flex flex-wrap items-center gap-2">
              {project.tags.map((t) => (
                <Badge key={t} variant="outline" className="font-mono">
                  {t}
                </Badge>
              ))}
            </Reveal>

            <Reveal delay={240} className="flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <Button asChild size="lg" className="h-11 px-5 text-sm">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    라이브 사이트 보기
                    <ArrowUpRight data-icon="inline-end" />
                  </a>
                </Button>
              ) : null}
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 px-5 text-sm"
              >
                <Link to="/#contact">
                  비슷한 작업 의뢰
                  <ArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <Card className="gap-0 p-0 ring-foreground/10">
              <dl className="divide-y divide-border">
                {[
                  ["Role", project.role],
                  ["Timeline", project.timeline],
                  ["Team", project.teamSize],
                  ["Stack", project.tags.join(", ")],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[80px_1fr] gap-4 px-6 py-4 sm:grid-cols-[96px_1fr] sm:px-7"
                  >
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-foreground">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HeroVisual({ name, image, caption }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <Reveal>
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-muted/40 ring-1 ring-foreground/10">
            {image ? (
              <img
                src={image}
                alt={`${name} 메인 비주얼`}
                loading="lazy"
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <>
                <div className="bg-dotgrid absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_60%_at_50%_50%,#000_30%,transparent_80%)]" />
                <div className="pointer-events-none absolute inset-0 grid place-items-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <ImageIcon className="size-8 opacity-40" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                      {name} · Hero Visual
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {caption || `FIG.01 — ${name} dashboard, primary view`}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Triptych({ project }) {
  const blocks = [
    { label: "도전", body: project.challenge },
    { label: "해결", body: project.approach },
    { label: "결과", body: project.result },
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="02"
          kicker="Overview"
          title="문제부터 결과까지"
          description="한 프로젝트를 어떻게 풀었는지, 도전·해결·결과 세 칸으로 먼저 요약합니다."
        />

        <Reveal className="mt-12 overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-foreground/5">
          <div className="grid gap-px bg-border md:grid-cols-3">
            {blocks.map((b) => (
              <div
                key={b.label}
                className="flex flex-col gap-2.5 bg-card p-7 sm:p-8"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand">
                  {b.label}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {b.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MetricsBand({ metrics }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="03"
          kicker="Outcome"
          title="숫자로 본 결과"
          description="감으로 말하지 않습니다. 출시 후 확인된 운영 지표만 적습니다."
        />

        <Reveal className="mt-12 overflow-hidden rounded-2xl border border-border bg-border ring-1 ring-foreground/5">
          <div className="grid grid-cols-2 gap-px lg:grid-cols-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col gap-1.5 bg-card p-6 sm:p-7"
              >
                <span className="font-heading text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-4xl">
                  {m.value}
                </span>
                <span className="text-sm text-muted-foreground">{m.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProcessTimeline({ steps }) {
  return (
    <section className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="04"
          kicker="Process"
          title="어떻게 풀었는가"
          description="문제 정의에서 출시·인계까지, 단계별로 무엇을 했는지 그대로 적었습니다."
        />

        <div className="mt-14 relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[11px]" />
          <ol className="flex flex-col gap-10">
            {steps.map((s, i) => (
              <Reveal
                key={s.week}
                delay={(i % 2) * 80}
                className="relative grid grid-cols-[28px_1fr] gap-5 sm:grid-cols-[40px_1fr]"
              >
                <span className="relative mt-1.5 grid size-4 place-items-center sm:size-6">
                  <span className="size-2 rounded-full bg-brand sm:size-2.5" />
                  <span className="absolute inset-0 rounded-full ring-1 ring-brand/30" />
                </span>
                <div className="flex flex-col gap-2 pb-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    {s.week}
                  </span>
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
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

function StackBlock({ stack, decisions }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="05"
          kicker="Stack"
          title="무엇으로 만들었는가"
          description="기술 스택과 핵심 설계 결정. 코드 너머의 이유를 같이 남깁니다."
        />

        <div className="mt-14 grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div className="flex flex-col divide-y divide-border">
            {stack.map((g, i) => (
              <Reveal
                key={g.label}
                delay={(i % 2) * 60}
                className="grid gap-4 py-6 sm:grid-cols-[140px_1fr] sm:gap-8"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {g.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <Badge key={it} variant="outline" className="font-mono">
                      {it}
                    </Badge>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <Card className="h-full gap-5 p-7 ring-foreground/10 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand">
                  Architecture at a glance
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                도구 선택은 결과를 위한 수단이었습니다. 가장 결과를 바꾼 네 가지
                결정을 짧게 정리했습니다.
              </p>
              <ul className="flex flex-col gap-2.5">
                {decisions.map((d) => (
                  <li
                    key={d}
                    className="grid grid-cols-[16px_1fr] items-start gap-3"
                  >
                    <span className="mt-1.5 inline-block size-1.5 rounded-full bg-brand" />
                    <span className="text-sm leading-relaxed text-foreground">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Gallery({ gallery, name }) {
  return (
    <section className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="06"
          kicker="Showcase"
          title="화면으로 보면"
          description="실제 운영 중인 화면을 흐름 순서대로 모았습니다."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {gallery.map((g, i) => (
            <Reveal key={g.caption} delay={(i % 2) * 80}>
              <figure className="group flex flex-col gap-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-background ring-1 ring-foreground/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:ring-2 group-hover:ring-brand/40">
                  {g.src ? (
                    <img
                      src={g.src}
                      alt={g.caption}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <>
                      <div className="bg-dotgrid absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_50%,#000_30%,transparent_80%)]" />
                      <div className="absolute inset-0 grid place-items-center">
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <ImageIcon className="size-7 opacity-40" />
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                            {name}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <figcaption className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {g.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextProjects({ items }) {
  if (!items.length) return null;
  return (
    <section className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="07"
          kicker="Next"
          title="함께 본 작업들"
          description="이 케이스를 본 분들이 자주 이어 본 다른 프로젝트입니다."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {items.map((p, i) => (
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

function CTABand() {
  return (
    <section className="bg-background">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 ring-1 ring-foreground/5 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-24 size-[420px] rounded-full bg-brand/15 blur-3xl" />
            <div className="relative grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand">
                  함께 만들고 싶다면
                </span>
                <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  다음 프로젝트, 같이 끝까지 만들까요?
                </h2>
                <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
                  {team.availability}. 짧은 인트로 콜부터 시작해 서로 맞는지
                  먼저 확인합니다.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-start gap-3 md:justify-end">
                <Button asChild size="lg" className="h-11 px-5 text-sm">
                  <Link to="/#contact">
                    함께하기
                    <ArrowUpRight data-icon="inline-end" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-11 px-5 text-sm"
                >
                  <a href={`mailto:${team.email}`}>
                    <Mail data-icon="inline-start" />
                    이메일 보내기
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WorkDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <NotFound />;

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <main>
      <Breadcrumb
        category={project.category}
        year={project.year}
        name={project.name}
      />
      <HeroBlock project={project} />
      <HeroVisual
        name={project.name}
        image={project.heroImage}
        caption={project.heroCaption}
      />
      <Triptych project={project} />
      <MetricsBand metrics={project.metrics} />
      <ProcessTimeline steps={project.process} />
      <StackBlock stack={project.stack} decisions={project.decisions} />
      <Gallery gallery={project.gallery} name={project.name} />
      <NextProjects items={related} />
      <CTABand />
    </main>
  );
}
