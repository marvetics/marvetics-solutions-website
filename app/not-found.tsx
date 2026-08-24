import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";

export default function NotFound() {
  return (
    <div className="pt-48 pb-32 min-h-[70vh] flex items-center">
      <Container>
        <span className="font-display text-8xl sm:text-9xl text-accent glow-text">
          404
        </span>
        <h1 className="font-display text-3xl sm:text-4xl mt-6 tracking-tight">
          This page didn&apos;t make it to production.
        </h1>
        <p className="mt-4 text-text-secondary max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-black"
        >
          Back to Home <ArrowUpRight size={16} />
        </Link>
      </Container>
    </div>
  );
}
