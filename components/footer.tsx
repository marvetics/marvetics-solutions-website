import Link from "next/link";
import { navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-primary">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <span className="font-display font-semibold text-xl">
              MARVETICS
            </span>
            <p className="mt-4 text-text-secondary text-sm max-w-sm leading-relaxed">
              A digital growth partner combining marketing strategy,
              technology, AI, automation, creative production and
              performance marketing to help businesses build and scale
              their digital presence.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-text-tertiary mb-4">
              Navigate
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-text-tertiary mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/consultation"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  Get a Consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-tertiary">
            © {new Date().getFullYear()} Marvetics Solutions. All rights
            reserved.
          </p>
          <p className="text-xs text-text-tertiary">
            Digital Growth · Creative Innovation · Business Transformation
          </p>
        </div>
      </div>
    </footer>
  );
}
