import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";

const placeholderCases = [
  { industry: "Real Estate", tag: "Lead Generation" },
  { industry: "Healthcare & Dental", tag: "Local SEO" },
  { industry: "Hospitality & Events", tag: "Social + Paid" },
];

export default function PortfolioTeaser() {
  return (
    <section className="relative py-28 sm:py-36 border-b border-border-subtle bg-bg-secondary">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <SectionHeading
            eyebrow="Selected Work"
            title="Case studies in progress."
          />
          <Reveal delay={0.15}>
            <Link
              href="/portfolio"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium border border-border-subtle rounded-full px-5 py-2.5 hover:border-accent transition-colors shrink-0"
            >
              View All Work <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {placeholderCases.map((c, i) => (
            <Reveal key={c.industry} delay={0.06 * i}>
              <div className="group relative aspect-[4/5] rounded-2xl border border-border-subtle overflow-hidden bg-gradient-to-br from-bg-elevated to-bg-primary p-6 flex flex-col justify-end">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,90,60,0.08),transparent_60%)] transition-opacity opacity-0 group-hover:opacity-100" />
                <span className="text-xs uppercase tracking-wider text-accent">
                  {c.tag}
                </span>
                <h3 className="font-display text-xl mt-2">{c.industry}</h3>
                <p className="mt-2 text-xs text-text-tertiary">
                  Case study publishing soon
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 sm:hidden">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium border border-border-subtle rounded-full px-5 py-2.5"
          >
            View All Work <ArrowUpRight size={14} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
