import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";
import { nav, socials, team } from "@/data/content";

const iconMap = { github: GithubIcon, linkedin: LinkedinIcon, x: XIcon };

function toRouterTarget(href) {
  if (typeof href !== "string") return "/";
  return href.startsWith("#") ? `/${href}` : href;
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-background">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex max-w-xs flex-col gap-3">
            <Link
              to="/"
              className="flex w-fit items-center gap-2 font-heading text-lg font-semibold tracking-tight"
            >
              <span className="grid size-7 place-items-center rounded-md bg-foreground text-background">
                <span className="size-2 rounded-full bg-background" />
              </span>
              {team.wordmark}
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {team.tagline}. {team.location}.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                to={toRouterTarget(item.href)}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            {socials.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <Button
                  key={s.label}
                  asChild
                  variant="ghost"
                  size="icon"
                  aria-label={s.label}
                >
                  <a href={s.href} target="_blank" rel="noreferrer noopener">
                    <Icon className="size-4" />
                  </a>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            © {year} {team.name}. All rights reserved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-brand"
          >
            맨 위로
            <ArrowUp className="size-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
