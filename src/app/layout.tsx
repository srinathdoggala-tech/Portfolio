import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO } from "@/lib/data";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-caveat",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0506",
};

export const metadata: Metadata = {
  title: "Srinath Doggala | Software Engineer — Backend & AI Systems",
  description:
    "Software engineer focused on backend APIs and evaluated AI systems. Founding intern at Sreeva AI (500+ candidates), 3+ years Fiverr delivery (15+ deployed apps), graduating May 2027.",
  keywords: [
    "Srinath Doggala",
    "Software Engineer",
    "AI Engineer",
    "Full-Stack Engineer",
    "Backend Engineer",
    "GenAI",
    "Agentic Systems",
    "Python",
    "C++20",
    "TypeScript",
    "FastAPI",
    "React 18",
    "LangGraph",
    "MCP",
    "PostgreSQL",
    "pgvector",
    "Terraform",
    "Kubernetes",
    "AWS Bedrock",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.portfolio }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    type: "website",
    title: "Srinath Doggala | Software Engineer — Backend & AI Systems",
    description:
      "Backend APIs and evaluated AI systems. Sreeva AI founding intern, 15+ deployed client apps, 300 passing Pytest tests, C++20 Limit Order Book.",
    url: PERSONAL_INFO.portfolio,
    siteName: "Srinath Doggala Portfolio",
    images: [
      {
        url: `${PERSONAL_INFO.portfolio}/profile.jpg`,
        width: 1024,
        height: 1536,
        alt: "Srinath Doggala in a navy blazer and white shirt",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Srinath Doggala | Software Engineer — Backend & AI Systems",
    description:
      "Backend APIs and evaluated AI systems. Python, C++20, TypeScript, FastAPI, PostgreSQL, LangGraph, MCP.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_INFO.name,
  jobTitle: "Software & AI Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Sreeva AI",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Chandigarh University",
  },
  url: PERSONAL_INFO.portfolio,
  sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedin],
  knowsAbout: [
    "Python",
    "C++20",
    "TypeScript",
    "FastAPI",
    "React 18",
    "PostgreSQL",
    "pgvector",
    "LangGraph",
    "RAG Pipelines",
    "MCP Tool Orchestration",
    "AWS Bedrock",
    "Terraform",
    "Kubernetes",
    "OpenTelemetry",
  ],
};

const introBootScript = `if (!location.hash) { document.documentElement.classList.add('intro'); setTimeout(function () { document.documentElement.classList.remove('intro'); }, 5000); }`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${caveat.variable} ${instrumentSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
