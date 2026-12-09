import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://siddhardhar.github.io/portfolio/";
const description = "AI and data engineering portfolio covering LLM evaluation, machine learning, and production data pipelines.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Siddhardha Ravi | AI & Data Engineering",
  description,
  keywords: [
    "Siddhardha Ravi",
    "Data Engineer",
    "Data Analyst",
    "AI Analytics",
    "LLM Evaluation",
    "Python",
    "AWS",
    "React",
    "FastAPI",
    "Salesforce Developer"
  ],
  authors: [{ name: "Siddhardha Ravi" }],
  creator: "Siddhardha Ravi",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Siddhardha Ravi | AI & Data Engineering",
    description,
    siteName: "Siddhardha Ravi Portfolio",
    images: [
      {
        url: new URL("ai-processor.webp", siteUrl),
        alt: "Silicon processor and circuit traces"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddhardha Ravi | AI & Data Engineering",
    description
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Siddhardha Ravi",
    jobTitle: "Data Engineer and AI-Integrated Analytics Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jersey City",
      addressRegion: "NJ",
      addressCountry: "US"
    },
    email: "mailto:Siddhardha.2611@gmail.com",
    knowsAbout: [
      "Data Engineering",
      "AI Analytics",
      "LLM Evaluation",
      "Python",
      "AWS",
      "React",
      "FastAPI",
      "Salesforce"
    ],
    alumniOf: [
      "Montclair State University",
      "Vel Tech University"
    ]
  };

  return (
    <html lang="en" className="dark">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
