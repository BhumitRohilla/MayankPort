import type { Metadata, Viewport } from 'next';
import { SITE_URL, WHATSAPP, PHONE_DISPLAY, EMAIL } from '@/lib/constants';
import './globals.css';

const TITLE = 'Mayank — Performance Marketer | Meta Ads & Lead Gen for India & UAE';
const DESCRIPTION =
  "Mayank is a performance marketer running Meta Ads for migration agencies, real estate and travel brands in India and the UAE. Qualified leads, not vanity posts. Free 20-minute funnel audit on WhatsApp.";
const KEYWORDS = [
  'performance marketer',
  'Meta Ads specialist',
  'Facebook Ads Dubai',
  'Instagram Ads UAE',
  'lead generation expert',
  'growth marketer India',
  'migration agency marketing',
  'real estate lead generation Dubai',
  'travel marketing India',
  'Mayank performance marketer',
  'WhatsApp lead generation',
  'ROAS optimization',
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | Mayank',
  },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: 'Mayank', url: SITE_URL }],
  creator: 'Mayank',
  publisher: 'Mayank',
  applicationName: 'Mayank Portfolio',
  category: 'Marketing',
  alternates: {
    canonical: '/',
    languages: {
      'en-IN': '/',
      'en-AE': '/',
      'hi-IN': '/',
      'ar-AE': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Mayank — Performance Marketer',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mayank — I bring leads, not posts.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
    creator: '@mayank',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.ico' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
  verification: {
    // Replace with real verification tokens before going live
    // google: 'XXXX',
    // yandex: 'XXXX',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#08080a',
  colorScheme: 'dark',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mayank',
  jobTitle: 'Performance Marketer & Meta Ads Specialist',
  description: DESCRIPTION,
  url: SITE_URL,
  email: `mailto:${EMAIL}`,
  telephone: `+${WHATSAPP}`,
  knowsLanguage: ['en', 'hi', 'ar'],
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United Arab Emirates' },
  ],
  knowsAbout: [
    'Meta Ads',
    'Facebook Advertising',
    'Instagram Advertising',
    'Lead Generation',
    'Performance Marketing',
    'Conversion Rate Optimization',
    'Marketing Funnels',
    'Reels Content Strategy',
  ],
  sameAs: [],
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Mayank — Performance Marketing',
  image: `${SITE_URL}/og-image.png`,
  description: DESCRIPTION,
  url: SITE_URL,
  telephone: `+${WHATSAPP}`,
  email: EMAIL,
  priceRange: 'AED 5,000 – AED 50,000+ / month',
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United Arab Emirates' },
  ],
  address: [
    { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressCountry: 'IN' },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '09:00',
    closes: '22:00',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: `+${WHATSAPP}`,
    availableLanguage: ['English', 'Hindi', 'Arabic'],
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Performance Marketing Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Meta Ads',
          description: 'Facebook & Instagram lead-gen campaigns built around CPL, not CTR.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Lead Gen Funnels',
          description: 'High-intent landing pages wired to CRM and WhatsApp.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Social Growth',
          description: 'Reels-first content engine — script, direction, edit, post.',
        },
      },
    ],
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Mayank — Performance Marketer',
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: ['en', 'hi', 'ar'],
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/#services` },
    { '@type': 'ListItem', position: 3, name: 'Results', item: `${SITE_URL}/#results` },
    { '@type': 'ListItem', position: 4, name: 'Contact', item: `${SITE_URL}/#contact` },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does Mayank do?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Mayank runs Meta (Facebook + Instagram) ad campaigns, builds lead-gen funnels, and produces Reels-first content for migration agencies, real estate developers and travel brands across India and the UAE.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the typical ad budget?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Monthly Meta Ads budgets range from AED 5,000 to AED 50,000+. Custom quote on request.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast do you reply?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Replies on WhatsApp typically arrive in under 12 minutes during working hours (09:00–22:00 GST).',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer a trial?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — a free 20-minute funnel audit on WhatsApp, plus a 30-day pilot with no long-term retainer.',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800;900&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Noto+Sans+Devanagari:wght@500;700&family=Noto+Sans+Arabic:wght@500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
