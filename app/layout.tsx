import Header from "@/components/Header";
import "./globals.css";
import { Inter } from "next/font/google";
import ActiveContextProvider from "@/components/ActiveContextProvider";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/Footer";
import Themer from "@/components/Themer";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";
const inter = Inter({ subsets: ["latin"] });

const pageTitle = `${siteConfig.name} | Software Engineer · Applied AI & Computer Vision`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: pageTitle,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  category: 'technology',
  keywords: [
    'Paul Yao Kudaya',
    'Paul Kudaya',
    'Yao Kudaya',
    'Kudaya',
    '0xNunana',
    'Paul Yao Kudaya portfolio',
    'Paul Yao Kudaya research',
    'Software Engineer Ghana',
    'Software Engineer',
    'Applied AI Engineer',
    'Computer Vision Researcher',
    'Deep Learning',
    'Efficient Machine Learning',
    'Edge AI',
    'Trustworthy AI',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // Search-console ownership tokens. Set these in Vercel env vars once you register the domain;
  // unset values are simply omitted from the page.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    type: 'profile',
    locale: 'en_GB',
    url: '/',
    title: pageTitle,
    description: siteConfig.description,
    siteName: siteConfig.name,
    firstName: 'Paul',
    lastName: 'Kudaya',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: siteConfig.description,
  },
}

const personId = `${siteConfig.url}/#person`
const websiteId = `${siteConfig.url}/#website`

// One @graph so Google can tie the site, the profile page and the person together
// (this is what feeds the knowledge panel for name searches).
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: siteConfig.name,
      givenName: 'Paul',
      additionalName: 'Yao',
      familyName: 'Kudaya',
      alternateName: ['Paul Kudaya', 'Yao Kudaya', '0xNunana'],
      url: siteConfig.url,
      image: `${siteConfig.url}/me.jpg`,
      jobTitle: siteConfig.title,
      description: siteConfig.description,
      email: `mailto:${siteConfig.email}`,
      nationality: { '@type': 'Country', name: 'Ghana' },
      // Add ORCID / X profile URLs here as they exist; each one links the identities in search.
      sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.scholar],
      worksFor: { '@type': 'Organization', name: 'BoxPower Inc.' },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Kwame Nkrumah University of Science and Technology',
      },
      // MSc in progress, so a current affiliation rather than alumni.
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'University of East London',
      },
      knowsAbout: [
        'Software Engineering',
        'Computer Vision',
        'Deep Learning',
        'Efficient Machine Learning',
        'Model Quantization',
        'Trustworthy AI',
        'Multimodal Large Language Models',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      alternateName: ['Paul Kudaya', 'paulyaokudaya.com'],
      description: siteConfig.description,
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteConfig.url}/#profilepage`,
      url: siteConfig.url,
      name: pageTitle,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
      about: { '@id': personId },
      inLanguage: 'en',
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Apply the saved / system theme before first paint so dark-mode visitors don't see a white flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
        {/* If React hasn't started within 3s (very old Safari, slow device, script blocked), reveal the
            content that animations keep hidden. Plain ES5 so it runs on any browser. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `setTimeout(function(){var d=document.documentElement;if(!d.hasAttribute('data-hydrated'))d.className+=' motion-fallback'},3000)`,
          }}
        />
      </head>
      <body className={`${inter.className} bg-gray-50 text-gray-950 relative pt-28 sm:pt-36 dark:bg-gray-950 dark:text-gray-50 dark:text-opacity-90`}>
        <div className='bg-[#fbe2e3] absolute top-[-6rem] right-[11rem] -z-10 h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#4b2728]'></div>
        <div className='bg-[#dbd7fb] absolute top-[-1rem] left-[-35rem] -z-10 h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#2b274b]'></div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ActiveContextProvider>
          <Header />
          {children}
          <Footer />
          <Themer />
          <Toaster position='top-right' />
        </ActiveContextProvider>
        <Analytics />
      </body>
    </html>
  );
}
