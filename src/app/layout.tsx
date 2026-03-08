import type { Metadata, Viewport } from "next";
import "./globals.css";

const BASE_URL = "https://icaluwu.space";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Teuku Vaickal Rizki Irdian — SEO & Web Developer Portfolio",
    template: "%s | Teuku Vaickal Rizki Irdian",
  },
  description:
    "Portfolio resmi Teuku Vaickal Rizki Irdian — SEO Specialist, WordPress Developer, dan Web Developer berbasis di Bekasi, Indonesia. Berpengalaman dalam Technical SEO, SvelteKit, React, dan Vue.js.",
  keywords: [
    "Teuku Vaickal Rizki Irdian",
    "Vaickal Rizki",
    "Ical Rizki",
    "icaluwu",
    "SEO Specialist Bekasi",
    "WordPress Developer Bekasi",
    "Web Developer Indonesia",
    "SEO Specialist Indonesia",
    "Technical SEO",
    "WordPress Developer",
    "SvelteKit Developer",
    "React Developer",
    "Portfolio Developer Indonesia",
    "Informatics UBSI",
    "BNSP Junior Web Developer",
  ],
  authors: [{ name: "Teuku Vaickal Rizki Irdian", url: BASE_URL }],
  creator: "Teuku Vaickal Rizki Irdian",
  publisher: "Teuku Vaickal Rizki Irdian",
  alternates: {
    canonical: BASE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Teuku Vaickal Rizki Irdian — SEO & Web Developer Portfolio",
    description:
      "SEO Specialist · WordPress Developer · Web Developer | Bekasi, Indonesia. Klik untuk melihat universe portfolio saya.",
    url: BASE_URL,
    siteName: "Vaickal Rizki Portfolio",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Teuku Vaickal Rizki Irdian — Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Teuku Vaickal Rizki Irdian — Portfolio",
    description: "SEO Specialist · WordPress Developer · Bekasi, ID",
    creator: "@icaluwu",
    images: ["/og-image.png"],
  },
  other: {
    "geo.region": "ID-JB",
    "geo.placename": "Bekasi, West Java, Indonesia",
    "geo.position": "-6.2349;107.0003",
    ICBM: "-6.2349, 107.0003",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00010a",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Teuku Vaickal Rizki Irdian",
  alternateName: ["Vaickal Rizki", "Ical Rizki", "icaluwu"],
  url: BASE_URL,
  image: `${BASE_URL}/og-image.png`,
  jobTitle: "SEO Specialist & Web Developer",
  description:
    "SEO Specialist, WordPress Developer, dan aspiring Full-Stack Developer berbasis di Bekasi, Indonesia.",
  email: "rizdian31@gmail.com",
  telephone: "+62-878-9654-2511",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bekasi",
    addressRegion: "Jawa Barat",
    addressCountry: "ID",
  },
  sameAs: [
    "https://github.com/icaluwu",
    "https://linkedin.com/in/icaluwu",
  ],
  knowsAbout: [
    "SEO",
    "WordPress",
    "Web Development",
    "SvelteKit",
    "React",
    "Vue.js",
    "Technical SEO",
    "On-Page SEO",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Bina Sarana Informatika",
    alternateName: "UBSI",
  },
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "BNSP Junior Web Developer",
      validFrom: "2023",
      validUntil: "2026",
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "BNSP Program Analyst",
      validFrom: "2025",
      validUntil: "2028",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id-ID">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
