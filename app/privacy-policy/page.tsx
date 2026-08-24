import type { Metadata } from "next";
import Container from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-40 pb-28">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl tracking-tight">Privacy Policy</h1>
        <p className="mt-4 text-text-tertiary text-sm">
          Placeholder — replace with counsel-reviewed copy before launch.
        </p>
        <div className="mt-10 space-y-6 text-text-secondary leading-relaxed text-sm">
          <p>
            Marvetics Solutions (&quot;we&quot;, &quot;us&quot;) respects
            your privacy. This page will describe what data we collect
            through this website (contact forms, consultation requests,
            analytics), how it is used, how long it is retained, and how
            you can request access to or deletion of your data.
          </p>
          <p>
            Sections to complete before launch: data we collect, how we
            use cookies and analytics (GA4, GTM, Meta Pixel), third-party
            processors (Supabase, email and WhatsApp providers), your
            rights, and contact details for privacy requests.
          </p>
        </div>
      </Container>
    </div>
  );
}
