import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { members } from "@/data/content";

export function Team() {
  return (
    <section id="team" className="border-b border-border bg-muted/20">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="02"
          kicker="Team"
          title="여섯 명의 스페셜리스트"
          description="프론트엔드부터 인프라까지, 제품의 모든 레이어를 직접 다루는 사람들입니다."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, i) => (
            <Reveal key={m.name} delay={(i % 3) * 80}>
              <Card className="group h-full gap-0 ring-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-brand/40">
                <CardHeader className="flex flex-row items-center gap-4">
                  <Avatar className="size-14">
                    <AvatarFallback className="bg-secondary font-heading text-base font-semibold text-foreground transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                      {m.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-heading text-lg font-semibold leading-tight tracking-tight text-foreground">
                      {m.name}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {m.nameEn}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col gap-4 pt-4">
                  <span className="text-sm font-medium text-brand">{m.role}</span>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {m.bio}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {m.skills.map((s) => (
                      <Badge key={s} variant="outline" className="font-mono">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="mt-4 justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    0{i + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button
                      asChild
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`${m.name} GitHub`}
                    >
                      <a href={m.github} target="_blank" rel="noreferrer noopener">
                        <GithubIcon className="size-4" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`${m.name} LinkedIn`}
                    >
                      <a href={m.linkedin} target="_blank" rel="noreferrer noopener">
                        <LinkedinIcon className="size-4" />
                      </a>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
