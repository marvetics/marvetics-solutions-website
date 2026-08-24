import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";

export default function CTASection() {
  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 h-[400px] w-[900px] rounded-full bg-accent/[0.08] blur-[100px]"
        aria-hidden
      />
      <Container className="relative text-center">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl tracking-tight text-balance max-w-3xl mx-auto">
            Ready to build your growth engine?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-text-secondary text-base sm:text-lg max-w-xl mx-auto">
            Tell us where your business is today. We&apos;ll map the fastest
            credible path to where it needs to be.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <Link
            href="/consultation"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-medium text-black hover:scale-[1.03] transition-transform"
          >
            Book a Strategy Consultation <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
