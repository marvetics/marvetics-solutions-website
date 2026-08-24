import type { Metadata } from "next";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on digital marketing, AI, SEO, paid advertising, social media, automation and business growth from Marvetics Solutions.",
};

const categories = [
  "Digital Marketing",
  "AI Marketing",
  "SEO",
  "Paid Advertising",
  "Social Media",
  "Automation",
  "Business Growth",
  "Branding",
];

export default function BlogPage() {
  return (
    <div className="pt-40 pb-28">
      <Container>
        <Reveal>
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
            Blog
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl mt-5 tracking-tight text-balance max-w-3xl">
            Field notes on digital growth.
          </h1>
          <p className="mt-6 text-text-secondary text-lg max-w-xl leading-relaxed">
            First articles publishing soon — each with an SEO title, meta
            description, category, author and related reading, structured
            for /blog/[slug].
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-16 flex flex-wrap gap-3">
            {categories.map((c) => (
              <span
                key={c}
                className="text-sm border border-border-subtle rounded-full px-4 py-2 text-text-secondary"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
