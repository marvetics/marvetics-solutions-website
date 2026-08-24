import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Marvetics Solutions client engagements — challenge, strategy, execution and results.",
};

const placeholderCases = [
  {
    industry: "Real Estate",
    tag: "Lead Generation · Paid Performance",
  },
  {
    industry: "Healthcare & Dental",
    tag: "Local SEO · Google Business Profile",
  },
  {
    industry: "Hospitality & Events",
    tag: "Social Media · Paid Performance",
  },
  {
    industry: "Interior & Home",
    tag: "Social Media · Influencer Marketing",
  },
];

export default function PortfolioPage() {
  return (
    <div className="pt-40 pb-28">
      <Container>
        <Reveal>
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
            Work
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl mt-5 tracking-tight text-balance max-w-3xl">
            Case studies, published as they close.
          </h1>
          <p className="mt-6 text-text-secondary text-lg max-w-xl leading-relaxed">
            Every case study on Marvetics goes live with a documented
            challenge, strategy, execution and result — never invented
            numbers. Here&apos;s what&apos;s in the pipeline.
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {placeholderCases.map((c, i) => (
            <Reveal key={c.industry} delay={0.05 * i}>
              <div className="group relative rounded-2xl border border-border-subtle overflow-hidden bg-bg-secondary/40 p-8 aspect-[16/10] flex flex-col justify-end">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,90,60,0.08),transparent_55%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-xs uppercase tracking-wider text-accent">
                  {c.tag}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl mt-3">
                  {c.industry}
                </h2>
                <p className="mt-2 text-xs text-text-tertiary">
                  Full case study publishing soon
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 rounded-2xl border border-border-subtle p-10 text-center">
            <h3 className="font-display text-2xl">
              Want to be our next case study?
            </h3>
            <Link
              href="/consultation"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-black"
            >
              Start Your Growth Journey <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
