import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import { offlinePrograms } from "@/lib/data";

export default function AcademyTeaser() {
  return (
    <section className="relative py-28 sm:py-36 border-b border-border-subtle overflow-hidden">
      <div className="absolute -right-40 top-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-accent/[0.06] blur-3xl" aria-hidden />
      <Container className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Reveal>
              <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
                Marvetics Academy
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mt-5 tracking-tight text-balance">
                Learn AI. Master Marketing.
                <br />
                Build Real-World Skills.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 text-text-secondary text-base sm:text-lg leading-relaxed max-w-md">
                Practical, AI-powered digital marketing training designed
                for students, professionals, freelancers and business
                owners who want to execute modern marketing — not just
                study it.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <Link
                href="/academy"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-black"
              >
                Explore the Academy <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="space-y-3">
            {offlinePrograms.map((program, i) => (
              <Reveal key={program.slug} delay={0.1 + i * 0.06}>
                <div
                  className={`rounded-2xl border p-6 transition-colors ${
                    program.flagship
                      ? "border-accent/40 bg-accent/[0.04]"
                      : "border-border-subtle"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      {program.flagship && (
                        <span className="text-[10px] uppercase tracking-wider text-accent font-medium">
                          Flagship · {program.positioning}
                        </span>
                      )}
                      <h3 className="font-display text-base sm:text-lg mt-1">
                        {program.name}
                      </h3>
                    </div>
                    <span className="shrink-0 text-xs text-text-tertiary border border-border-subtle rounded-full px-3 py-1">
                      {program.duration}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
