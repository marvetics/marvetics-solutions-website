import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import { growthProcess } from "@/lib/data";

export default function Process() {
  return (
    <section className="relative py-28 sm:py-36 border-b border-border-subtle bg-bg-secondary">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A repeatable path from stuck to scaling."
        />

        <div className="mt-16 overflow-x-auto">
          <div className="flex flex-col lg:flex-row lg:min-w-[1000px] gap-0">
            {growthProcess.map((step, i) => (
              <Reveal key={step.number} delay={0.05 * i} className="flex-1">
                <div className="relative pl-6 lg:pl-0 lg:pt-8 border-l lg:border-l-0 lg:border-t border-border-subtle py-6 lg:py-0 lg:pr-6">
                  <span
                    className="absolute -left-[5px] top-6 lg:left-0 lg:-top-[5px] h-[9px] w-[9px] rounded-full bg-accent"
                    aria-hidden
                  />
                  <span className="font-display text-3xl text-text-tertiary">
                    {step.number}
                  </span>
                  <h3 className="font-display text-lg mt-3 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed max-w-[220px]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
