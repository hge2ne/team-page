import { useState } from "react";
import { Mail, MapPin, Send, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";
import { team, socials } from "@/data/content";

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon, x: XIcon };

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section id="contact" className="relative overflow-hidden border-b border-border">
      <div className="bg-dotgrid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(120%_90%_at_50%_100%,#000_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* left: pitch + details */}
          <div className="flex flex-col">
            <Reveal className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-muted-foreground">
                05
              </span>
              <span className="h-px w-8 bg-border" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
                Contact
              </span>
            </Reveal>

            <Reveal
              as="h2"
              delay={60}
              className="font-heading mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-5xl"
            >
              함께 만들 준비가
              <br />
              되어 있어요.
            </Reveal>

            <Reveal
              as="p"
              delay={120}
              className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
            >
              새 제품, 리뉴얼, 또는 짧은 자문까지 — 어떤 단계든 편하게 연락 주세요.
              보통 영업일 기준 하루 안에 답장 드립니다.
            </Reveal>

            <Reveal delay={180} className="mt-10 flex flex-col gap-4">
              <a
                href={`mailto:${team.email}`}
                className="group inline-flex w-fit items-center gap-3 text-lg font-medium text-foreground transition-colors hover:text-brand"
              >
                <span className="grid size-9 place-items-center rounded-lg border border-border bg-background transition-colors group-hover:border-brand/40 group-hover:text-brand">
                  <Mail className="size-4" />
                </span>
                {team.email}
              </a>
              <div className="inline-flex items-center gap-3 text-muted-foreground">
                <span className="grid size-9 place-items-center rounded-lg border border-border bg-background">
                  <MapPin className="size-4" />
                </span>
                {team.location}
              </div>
            </Reveal>

            <Reveal delay={240} className="mt-10 flex items-center gap-2">
              {socials.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <Button
                    key={s.label}
                    asChild
                    variant="outline"
                    size="icon-lg"
                    aria-label={s.label}
                  >
                    <a href={s.href} target="_blank" rel="noreferrer noopener">
                      <Icon className="size-4" />
                    </a>
                  </Button>
                );
              })}
            </Reveal>
          </div>

          {/* right: form */}
          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-6 ring-1 ring-foreground/5 sm:p-8"
            >
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="name">이름</FieldLabel>
                  <Input id="name" name="name" placeholder="홍길동" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">이메일</FieldLabel>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="message">메시지</FieldLabel>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="어떤 프로젝트를 함께하고 싶으신가요?"
                    required
                  />
                </Field>
                <Button type="submit" size="lg" className="h-11 w-full" disabled={sent}>
                  {sent ? (
                    <>
                      <Check data-icon="inline-start" />
                      메시지를 보냈어요
                    </>
                  ) : (
                    <>
                      메시지 보내기
                      <Send data-icon="inline-end" />
                    </>
                  )}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  데모 폼입니다 — 실제로 전송되지 않습니다.
                </p>
              </FieldGroup>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
