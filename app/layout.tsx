import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { site, publications } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const pageTitle = `${site.name} · Software Engineer, Applied AI & Computer Vision`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: pageTitle, template: `%s · ${site.name}` },
  description: site.description,
  keywords: [
    site.name,
    "Software Engineer",
    "Applied AI",
    "Computer Vision",
    "Efficient Machine Learning",
    "Edge AI",
    "Model Quantization",
    "Trustworthy AI",
    "Medical Image Analysis",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "en_GB",
    url: "/",
    title: pageTitle,
    description: site.description,
    siteName: site.name,
    firstName: "Paul",
    lastName: "Kudaya",
  },
  twitter: { card: "summary_large_image", title: pageTitle, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      image: `${site.url}/me.jpg`,
      email: `mailto:${site.email}`,
      jobTitle: "Software Engineer",
      description: site.description,
      homeLocation: { "@type": "Place", name: site.location },
      worksFor: { "@type": "Organization", name: "BoxPower" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Kwame Nkrumah University of Science and Technology" },
      affiliation: { "@type": "CollegeOrUniversity", name: "University of East London" },
      sameAs: [site.github, site.linkedin, site.scholar],
      knowsAbout: [
        "Software Engineering",
        "Computer Vision",
        "Deep Learning",
        "Model Quantization",
        "Edge AI",
        "Trustworthy AI",
        "Multimodal Large Language Models",
      ],
    },
    ...publications.map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      datePublished: p.year,
      isPartOf: { "@type": "Periodical", name: p.venue },
      sameAs: `https://doi.org/${p.doi}`,
      author: p.authors.map((name) =>
        name === p.self ? { "@id": `${site.url}/#person` } : { "@type": "Person", name },
      ),
    })),
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks the page as scripted before first paint, so reveal animations only hide
            content when the script that reveals it is guaranteed to run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-svh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
