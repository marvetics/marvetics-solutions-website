import type { Metadata } from "next";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Marvetics Solutions to discuss your digital growth strategy.",
};

export default function ContactPage() {
  return (
    <div className="pt-40 pb-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <Reveal>
              <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
                Contact
              </span>
              <h1 className="font-display text-4xl sm:text-5xl mt-5 tracking-tight text-balance">
                Let&apos;s talk about your growth.
              </h1>
              <p className="mt-6 text-text-secondary text-lg leading-relaxed max-w-md">
                Tell us about your business and where you want it to go.
                We&apos;ll get back to you within one business day.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-12 space-y-6 text-sm">
                <div>
                  <p className="text-text-tertiary">Based in</p>
                  <p className="mt-1">Bhopal, Madhya Pradesh, India</p>
                </div>
                <div>
                  <p className="text-text-tertiary">Looking for a full strategy session?</p>
                  <a
                    href="/consultation"
                    className="mt-1 inline-block text-accent hover:underline"
                  >
                    Book a consultation instead →
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border-subtle p-8 sm:p-10 bg-bg-secondary/40">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
