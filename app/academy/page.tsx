import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import SectionHeading from "@/components/ui/section-heading";
import {
  onlineProgram,
  offlinePrograms,
  academyTools,
  academyMethodology,
  academyAudience,
  academyWhy,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Marvetics Academy — AI-Powered Digital Marketing Training",
  description:
    "Practical, AI-powered digital marketing training for students, professionals, freelancers and business owners. Online and offline programs from 1 to 7 months.",
};

export default function AcademyPage() {
  return (
    <div className="pt-40">
      {/* Hero */}
      <Container>
        <Reveal>
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
            Marvetics Academy
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl mt-5 tracking-tight text-balance max-w-3xl">
            Learn AI. Master Marketing. Build Real-World Skills.
          </h1>
          <p className="mt-6 text-text-secondary text-lg max-w-xl leading-relaxed">
            Practical, AI-powered digital marketing training designed to
            help students, professionals, freelancers and business owners
            build real skills and execute modern marketing.
          </p>
        </Reveal>
      </Container>

      {/* Online program */}
      <section className="mt-24 py-20 border-t border-border-subtle bg-bg-secondary">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            <div>
              <span className="text-xs uppercase tracking-wider text-accent font-medium">
                Online
              </span>
              <h2 className="font-display text-3xl mt-3 tracking-tight">
                {onlineProgram.name}
              </h2>
              <p className="mt-3 text-sm text-text-tertiary">
                {onlineProgram.duration} · Online
              </p>
              <Link
                href="/consultation"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-black"
              >
                {onlineProgram.cta} <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {onlineProgram.skills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-3 text-sm py-2.5 border-b border-border-subtle"
                >
                  <Check size={14} className="text-accent shrink-0" />
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Offline programs */}
      <section className="py-24 border-t border-border-subtle">
        <Container>
          <SectionHeading
            eyebrow="Offline"
            title="Three programs. Pick your depth."
          />
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {offlinePrograms.map((program, i) => (
              <Reveal key={program.slug} delay={0.06 * i}>
                <div
                  className={`h-full flex flex-col rounded-2xl border p-8 ${
                    program.flagship
                      ? "border-accent/50 bg-accent/[0.04]"
                      : "border-border-subtle"
                  }`}
                >
                  {program.flagship && (
                    <span className="text-[10px] uppercase tracking-wider text-accent font-medium mb-3">
                      Flagship Program
                    </span>
                  )}
                  <h3 className="font-display text-xl tracking-tight">
                    {program.name}
                  </h3>
                  {program.positioning && (
                    <p className="mt-1 text-sm text-accent">
                      {program.positioning}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-text-tertiary">
                    {program.duration} · Offline
                  </p>

                  <ul className="mt-6 space-y-2.5 flex-1">
                    {program.skills.slice(0, 6).map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2.5 text-sm text-text-secondary"
                      >
                        <Check size={14} className="text-accent shrink-0 mt-0.5" />
                        {skill}
                      </li>
                    ))}
                    {program.skills.length > 6 && (
                      <li className="text-xs text-text-tertiary pl-6">
                        +{program.skills.length - 6} more
                      </li>
                    )}
                  </ul>

                  <Link
                    href="/consultation"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-border-subtle px-6 py-3 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
                  >
                    {program.cta} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Methodology */}
      <section className="py-24 border-t border-border-subtle bg-bg-secondary">
        <Container>
          <SectionHeading eyebrow="Methodology" title="From learning to leverage." />
          <div className="mt-14 flex flex-wrap gap-4">
            {academyMethodology.map((step, i) => (
              <Reveal key={step} delay={0.05 * i}>
                <div className="flex items-center gap-4">
                  <span className="font-display text-2xl sm:text-3xl tracking-tight">
                    {step}
                  </span>
                  {i < academyMethodology.length - 1 && (
                    <ArrowUpRight
                      size={16}
                      className="rotate-45 text-accent"
                    />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Audience */}
      <section className="py-24 border-t border-border-subtle">
        <Container>
          <SectionHeading eyebrow="Who It's For" title="Built for five kinds of ambition." />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {academyAudience.map((a, i) => (
              <Reveal key={a.title} delay={0.05 * i}>
                <div className="border-t border-accent pt-5">
                  <h3 className="font-display text-base">{a.title}</h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {a.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Marvetics */}
      <section className="py-24 border-t border-border-subtle bg-bg-secondary">
        <Container>
          <SectionHeading eyebrow="Why Marvetics" title="Training built by practitioners." />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {academyWhy.map((w, i) => (
              <Reveal key={w.title} delay={0.05 * i}>
                <h3 className="font-display text-lg">{w.title}</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  {w.description}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Tools */}
      <section className="py-24 border-t border-border-subtle">
        <Container>
          <SectionHeading eyebrow="Tools You'll Use" title="The real marketing stack." />
          <div className="mt-12 flex flex-wrap gap-3">
            {academyTools.map((tool, i) => (
              <Reveal key={tool} delay={0.02 * i}>
                <span className="text-sm border border-border-subtle rounded-full px-4 py-2 text-text-secondary">
                  {tool}
                </span>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-28 border-t border-border-subtle text-center">
        <Container>
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
              Enrollment is by consultation.
            </h2>
            <p className="mt-4 text-text-secondary max-w-md mx-auto">
              We talk to every applicant first to make sure the program
              matches where you actually are.
            </p>
            <Link
              href="/consultation"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-black"
            >
              Talk to the Academy Team <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
