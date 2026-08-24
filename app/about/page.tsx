import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import SectionHeading from "@/components/ui/section-heading";
import { founder } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Marvetics Solutions is a digital growth partner founded by Sahil Kumar Chaudhary — combining strategy, technology, AI, automation and creative under one roof.",
};

export default function AboutPage() {
  return (
    <div className="pt-40 pb-28">
      <Container>
        <Reveal>
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
            About Marvetics
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl mt-5 tracking-tight text-balance max-w-3xl">
            A growth partner, not another vendor.
          </h1>
          <p className="mt-6 text-text-secondary text-lg max-w-xl leading-relaxed">
            Marvetics Solutions is a digital growth partner that combines
            marketing strategy, technology, AI, automation, creative
            production and performance marketing to help businesses build
            and scale their digital presence.
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 py-10 border-y border-border-subtle">
          {["Digital Growth", "Creative Innovation", "Business Transformation"].map(
            (pillar, i) => (
              <Reveal key={pillar} delay={0.06 * i}>
                <span className="font-display text-lg tracking-tight">
                  {pillar}
                </span>
              </Reveal>
            )
          )}
        </div>

        <section className="mt-24">
          <SectionHeading eyebrow="Founder" title="Built and led by a practitioner." />
          <Reveal delay={0.1}>
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <div className="aspect-[4/5] rounded-2xl border border-border-subtle bg-gradient-to-br from-bg-elevated to-bg-secondary flex items-center justify-center">
                <span className="font-display text-6xl text-text-tertiary">
                  {founder.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              </div>
              <div className="lg:col-span-2">
                <h3 className="font-display text-2xl sm:text-3xl tracking-tight">
                  {founder.name}
                </h3>
                <p className="mt-1 text-accent text-sm">
                  {founder.designation}
                </p>
                <p className="mt-6 text-text-secondary leading-relaxed max-w-xl">
                  Sahil leads Marvetics with a focus on AI-driven strategy,
                  performance marketing and building systems that let
                  businesses scale their digital presence without adding
                  headcount for every new channel.
                </p>
                <Link
                  href="/consultation"
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-border-subtle px-6 py-3 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
                >
                  Talk to Sahil <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </Container>
    </div>
  );
}
