import { Manrope } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Musa Khan | Flutter Developer & AI Automation Engineer",
    template: "%s | Musa Khan",
  },
  description:
    "Flutter developer and AI automation engineer based in Pakistan. Building mobile apps and n8n workflows for local and international clients.",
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
    title: "Musa Khan | Flutter Developer & AI Automation Engineer",
    description:
      "Cross-platform mobile apps and AI-powered automation workflows. Available for freelance and full-time work.",
    images: [
      {
        url: "/images/musa-khan-portrait-new.jpg",
        width: 1495,
        height: 2048,
        alt: "Musa Khan | Flutter Developer & AI Automation Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Musa Khan | Flutter Developer & AI Automation Engineer",
    description:
      "Cross-platform mobile apps and AI-powered automation workflows.",
    images: ["/images/musa-khan-portrait-new.jpg"],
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
  image: `${SITE.url}/images/musa-khan-portrait-new.jpg`,
  jobTitle: "Flutter Developer & AI Automation Engineer",
  email: `mailto:${SITE.email}`,
  telephone: SITE.phone,
  sameAs: [SITE.github, SITE.linkedin],
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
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
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <head>
        {/* Apply only the theme attribute before paint; the rest of the tree hydrates normally. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t='system';try{t=localStorage.getItem('portfolio-theme')||'system'}catch(e){}document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'})()` }} />
      </head>
      <body>
        <a href="#projects" className="skip-link">
          Skip to projects
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
