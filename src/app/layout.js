import "./globals.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import ExperienceShell from "./components/experience/ExperienceShell";
import { getRequestLanguage } from "./lib/locale";

const baseMetadata = {
  title: "Christian Fryksten | System Developer & IT Specialist",
  description:
    "Christian Fryksten is an IT specialist and system developer working with Java, modern web technology and experimental projects.",
  metadataBase: new URL("https://fryksten.dev"),
  keywords: [
    "Christian Fryksten",
    "Fryksten",
    "fullstack developer",
    "React developer",
    "Next.js portfolio",
    "JavaScript developer",
    "web development",
    "MongoDB",
    "Node.js",
    "frontend",
    "backend",
  ],
  authors: [
    {
      name: "Christian Fryksten",
      url: "https://fryksten.dev",
    },
  ],
  creator: "Christian Fryksten",
  publisher: "Christian Fryksten",
  alternates: {
    canonical: "https://fryksten.dev/",
  },
  openGraph: {
    title: "Christian Fryksten | System Developer",
    description:
      "Showcasing fullstack development projects using modern web technologies like React, Next.js, and Node.js.",
    url: "https://fryksten.dev/",
    siteName: "Christian Fryksten",
    type: "website",
    images: [
      {
        url: "/images/link-picture.png",
        width: 1200,
        height: 630,
        alt: "Christian Fryksten Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Fryksten | Portfolio",
    description:
      "See projects and skills in fullstack development, clean UI, and modern web technologies.",
    images: ["/images/link-picture.png"],
  },
};

export async function generateMetadata() {
  const language = await getRequestLanguage();
  if (language === "en") return baseMetadata;
  const description = "Christian Fryksten är IT-specialist och systemutvecklare med fokus på Java, moderna webbtekniker och experimentella projekt.";
  return {
    ...baseMetadata,
    title: "Christian Fryksten | Systemutvecklare och IT-specialist",
    description,
    openGraph: { ...baseMetadata.openGraph, title: "Christian Fryksten | Systemutvecklare", description },
    twitter: { ...baseMetadata.twitter, title: "Christian Fryksten | Portfolio", description },
  };
}

export default async function RootLayout({ children }) {
  const language = await getRequestLanguage();
  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon1.ico" type="image/ico" />
        <meta name="theme-color" content="#0c1016" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Christian Fryksten",
              url: "https://fryksten.dev",
              jobTitle: "IT Specialist and System Developer",
              sameAs: [
                "https://github.com/EmpyreanMist",
                "https://www.linkedin.com/in/christian-fryksten",
              ],
              worksFor: {
                "@type": "Organization",
                name: "Tullverket",
              },
            }),
          }}
        />
      </head>

      <body>
        <ExperienceShell initialLanguage={language}>{children}</ExperienceShell>
      </body>
    </html>
  );
}
