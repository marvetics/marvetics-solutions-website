import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import { serviceCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Growth marketing, paid performance, social media, automation, web & technology and creative production — six disciplines under one Marvetics roof.",
};

export default function ServicesPage() {
  return (
    <div className="pt-40 pb-28">
      <Container>
        <Reveal>
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
            Services
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl mt-5 tracking-tight text-balance max-w-3xl">
            Every growth lever, engineered to work together.
          </h1>
          <p className="mt-6 text-text-secondary text-lg max-w-xl">
            We don&apos;t sell one-off services. Each discipline below plugs
            into the same strategy, so nothing works in isolation.
          </p>
        </Reveal>

        <div className="mt-20 border-t border-border-subtle">
          {serviceCategories.map((service, i) => (
            <Reveal key={service.slug} delay={0.04 * i}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 py-10 border-b border-border-subtle hover:bg-bg-secondary/50 transition-colors px-2 -mx-2 rounded-lg"
              >
                <span className="font-display text-2xl text-text-tertiary w-12 shrink-0">
                  {service.eyebrow}
                </span>
                <div className="flex-1">
                  <h2 className="font-display text-2xl sm:text-3xl tracking-tight group-hover:text-accent transition-colors">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-text-secondary text-sm sm:text-base max-w-xl">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {service.items.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] text-text-tertiary border border-border-subtle rounded-full px-2.5 py-1"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-text-tertiary group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
