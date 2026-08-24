"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import { serviceCategories } from "@/lib/data";

export default function ServicesOverview() {
  return (
    <section className="relative py-28 sm:py-36 border-b border-border-subtle">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="One ecosystem. Every growth lever."
          description="Six disciplines, working together instead of in isolation."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-subtle rounded-2xl overflow-hidden">
          {serviceCategories.map((service, i) => (
            <Reveal key={service.slug} delay={0.04 * i}>
              <motion.div
                whileHover="hover"
                className="group relative h-full bg-bg-primary p-8 sm:p-9 flex flex-col justify-between min-h-[280px]"
              >
                <motion.div
                  variants={{
                    hover: { opacity: 1 },
                  }}
                  initial={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/[0.06] to-transparent transition-opacity"
                />
                <div className="relative">
                  <span className="text-xs text-accent font-medium tracking-wider">
                    {service.eyebrow}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl mt-3 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="relative mt-8">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.items.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="text-[11px] text-text-tertiary border border-border-subtle rounded-full px-2.5 py-1"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary group-hover:text-accent transition-colors"
                  >
                    Learn More
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
