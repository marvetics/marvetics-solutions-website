import type { Metadata } from "next";
import Container from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="pt-40 pb-28">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl tracking-tight">Terms of Service</h1>
        <p className="mt-4 text-text-tertiary text-sm">
          Placeholder — replace with counsel-reviewed copy before launch.
        </p>
        <div className="mt-10 space-y-6 text-text-secondary leading-relaxed text-sm">
          <p>
            This page will set out the terms under which visitors use
            marvetics.com and the terms under which Marvetics Solutions
            delivers services and Academy programs to clients and
            students, including payment terms, refund policy, and
            intellectual property ownership for delivered work.
          </p>
        </div>
      </Container>
    </div>
  );
}
