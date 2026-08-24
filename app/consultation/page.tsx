import type { Metadata } from "next";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import ConsultationForm from "./consultation-form";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Request a strategy consultation with Marvetics Solutions and get a growth roadmap for your business.",
};

export default function ConsultationPage() {
  return (
    <div className="pt-40 pb-28">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
              Strategy Consultation
            </span>
            <h1 className="font-display text-4xl sm:text-5xl mt-5 tracking-tight text-balance">
              Get a growth roadmap for your business.
            </h1>
            <p className="mt-6 text-text-secondary text-lg leading-relaxed">
              A few details up front means the first conversation is
              already strategic, not a discovery call about basics.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 max-w-2xl rounded-2xl border border-border-subtle p-8 sm:p-10 bg-bg-secondary/40">
            <ConsultationForm />
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
