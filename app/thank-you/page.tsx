import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <div className="pt-48 pb-32 min-h-[70vh] flex items-center">
      <Container>
        <Reveal>
          <div className="h-14 w-14 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center">
            <Check className="text-accent" size={24} />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl mt-8 tracking-tight max-w-xl text-balance">
            Got it. We&apos;ll be in touch shortly.
          </h1>
          <p className="mt-5 text-text-secondary text-lg max-w-md">
            A member of the Marvetics team will follow up within one
            business day.
          </p>
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-border-subtle px-6 py-3 text-sm font-medium hover:border-accent transition-colors"
          >
            Back to Home <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </Container>
    </div>
  );
}
