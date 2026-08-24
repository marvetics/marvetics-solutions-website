import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import { serviceCategories } from "@/lib/data";

export function generateStaticParams() {
  return serviceCategories.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = serviceCategories.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = serviceCategories.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const currentIndex = serviceCategories.findIndex((s) => s.slug === params.slug);
  const next =
    serviceCategories[(currentIndex + 1) % serviceCategories.length];

  return (
    <div className="pt-40 pb-28">
      <Container>
        <Reveal>
          <Link
            href="/services"
            className="text-sm text-text-tertiary hover:text-text-primary transition-colors"
          >
            ← All Services
          </Link>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
                {service.eyebrow} · {service.title}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl mt-5 tracking-tight text-balance">
                {service.title}
              </h1>
              <p className="mt-6 text-text-secondary text-lg leading-relaxed max-w-xl">
                {service.description}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-3 border-b border-border-subtle"
                  >
                    <Check size={16} className="text-accent shrink-0" />
                    <span className="text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-border-subtle p-8 sticky top-32 bg-bg-secondary/40">
              <h3 className="font-display text-xl">
                Ready to talk {service.title.toLowerCase()}?
              </h3>
              <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                Tell us about your business and we&apos;ll map how this fits
                into your growth strategy.
              </p>
              <Link
                href="/consultation"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-black"
              >
                Book a Consultation <ArrowUpRight size={16} />
              </Link>
              <Link
                href={`/services/${next.slug}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-subtle px-6 py-3 text-sm font-medium text-text-primary hover:border-accent transition-colors"
              >
                Next: {next.title}
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
