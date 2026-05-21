import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { clients } from "@/data/content";

export function Clients() {
  return (
    <section id="clients" className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          index="16"
          kicker="Clients"
          title="이런 분들과 일했습니다"
          description="스타트업부터 상장사까지. 한 번의 프로젝트로 끝나지 않고 오래 함께한 분들이 많습니다."
        />

        {/* Text-only logo wall — gap-px hairline grid, grayscale → foreground on hover */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((c, i) => (
            <Reveal
              key={c}
              delay={(i % 5) * 50}
              className="flex items-center justify-center bg-background px-6 py-9 sm:py-10"
            >
              <span className="font-heading text-lg font-semibold tracking-tight text-muted-foreground transition-colors hover:text-foreground sm:text-xl">
                {c}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
