import { Manrope, Playfair_Display } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Musa Khan — Flutter Developer & Automation Engineer",
    template: "%s | Musa Khan",
  },
  description:
    "Musa Khan is a Flutter developer and automation engineer from Pakistan building cross-platform mobile apps, n8n automation workflows, and AI-powered products. Available for freelance and full-time work.",
  keywords: [
    "Musa Khan",
    "Flutter developer",
    "automation engineer",
    "n8n workflows",
    "mobile app developer Pakistan",
    "React Native developer",
    "AI automation",
    "freelance Flutter developer",
  ],
  authors: [{ name: "Musa Khan", url: SITE.url }],
  creator: "Musa Khan",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: "Musa Khan — Portfolio",
    title: "Musa Khan — Flutter Developer & Automation Engineer",
    description:
      "Cross-platform mobile apps and AI-powered automation workflows. Available for freelance and full-time work.",
    images: [
      {
        url: "/images/portrait.jpg",
        width: 900,
        height: 506,
        alt: "Musa Khan — Flutter Developer & Automation Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Musa Khan — Flutter Developer & Automation Engineer",
    description:
      "Cross-platform mobile apps and AI-powered automation workflows.",
    images: ["/images/portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Musa Khan",
  url: SITE.url,
  image: `${SITE.url}/images/portrait.jpg`,
  jobTitle: "Flutter Developer & Automation Engineer",
  email: `mailto:${SITE.email}`,
  telephone: SITE.phone,
  sameAs: [SITE.github, SITE.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "COMSATS University Islamabad",
  },
  knowsAbout: [
    "Flutter",
    "Dart",
    "React Native",
    "n8n workflow automation",
    "AI-assisted development",
    "Next.js",
    "Node.js",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
