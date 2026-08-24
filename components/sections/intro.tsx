import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";

export default function Intro() {
  return (
    <section className="relative py-28 sm:py-36 border-b border-border-subtle">
      <Container>
        <Reveal>
          <p className="font-display text-balance max-w-4xl text-2xl sm:text-3xl md:text-4xl leading-tight tracking-tight">
            We don&apos;t just market businesses.{" "}
            <span className="text-text-secondary">
              We build their digital growth engine.
            </span>
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl text-text-secondary text-base sm:text-lg leading-relaxed">
            Marvetics integrates strategy, marketing, technology,
            automation and creative into one ecosystem — so growth doesn&apos;t
            depend on juggling five different vendors who don&apos;t talk to
            each other.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
