import { ReactNode } from "react";
import Reveal from "./reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}>
      {eyebrow && (
        <Reveal>
          <div className="flex items-center gap-3 mb-5 justify-start">
            {align !== "center" && (
              <span className="h-px w-8 bg-accent" aria-hidden />
            )}
            <span className="text-xs uppercase tracking-[0.2em] text-accent font-medium">
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-balance">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-text-secondary text-base sm:text-lg leading-relaxed">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
