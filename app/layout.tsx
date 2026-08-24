import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import SmoothScroll from "@/components/smooth-scroll";

export const metadata: Metadata = {
  metadataBase: new URL("https://marvetics.com"),
  title: {
    default: "Marvetics Solutions — Build Digital Growth",
    template: "%s | Marvetics Solutions",
  },
  description:
    "Marvetics Solutions helps ambitious businesses build, market, automate and scale their digital presence through integrated growth systems — strategy, technology, marketing and creative under one roof.",
  keywords: [
    "digital marketing agency",
    "AI marketing",
    "performance marketing",
    "SEO agency",
    "Marvetics Solutions",
    "Marvetics Academy",
    "digital marketing training Bhopal",
  ],
  openGraph: {
    title: "Marvetics Solutions — Build Digital Growth",
    description:
      "Strategy, technology, marketing and creativity engineered to move businesses forward.",
    url: "https://marvetics.com",
    siteName: "Marvetics Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marvetics Solutions — Build Digital Growth",
    description:
      "Strategy, technology, marketing and creativity engineered to move businesses forward.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="grain antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Marvetics Solutions",
              url: "https://marvetics.com",
              description:
                "Digital growth partner combining marketing strategy, technology, AI, automation, creative production and performance marketing.",
              founder: {
                "@type": "Person",
                name: "Sahil Kumar Chaudhary",
              },
            }),
          }}
        />
        <SmoothScroll>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
