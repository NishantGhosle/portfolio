
import type { Metadata } from "next";
import {
  Space_Grotesk,
  Manrope,
  IBM_Plex_Mono,
  DM_Serif_Display,
} from "next/font/google";

import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const url = "https://nishantghosle.dev";

export const metadata: Metadata = {
  metadataBase: new URL(url),

  title:
    "Nishant Ghosle | Full Stack Engineer | Generative AI & Agentic AI",

  description:
    "Full Stack Engineer with 3+ years of experience building production-ready Generative AI applications, Agentic AI workflows, enterprise RAG systems and real-time voice AI solutions using Python, FastAPI, LangChain, LangGraph, React, PostgreSQL and AWS.",

  keywords: [
    "Nishant Ghosle",
    "Full Stack Engineer",
    "AI Engineer",
    "Generative AI Engineer",
    "Agentic AI Engineer",
    "RAG Engineer",
    "Multi-Agent Systems",
    "Enterprise RAG",
    "Real-Time Voice AI",
    "LLM Engineering",
    "LangChain",
    "LangGraph",
    "MCP",
    "FastMCP",
    "FastAPI",
    "Python",
    "Node.js",
    "React",
    "TypeScript",
    "OpenAI",
    "Pinecone",
    "PostgreSQL",
    "pgvector",
    "Redis",
    "AWS",
    "Docker",
  ],

  authors: [
    {
      name: "Nishant Ghosle",
    },
  ],

  openGraph: {
    title:
      "Nishant Ghosle | Full Stack Engineer | Generative AI & Agentic AI",

    description:
      "Building production-ready Generative AI applications, enterprise RAG systems, multi-agent workflows and real-time voice AI solutions.",

    url,
    siteName: "Nishant Ghosle Portfolio",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nishant Ghosle | Full Stack Engineer",
    description:
      "Generative AI · Agentic AI · RAG · Multi-Agent Systems · Voice AI · Backend Engineering",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",

  name: "Nishant Ghosle",

  jobTitle: "Full Stack Engineer",

  description:
    "Software Engineer with 3+ years of experience building production backend systems, full-stack web applications and Generative AI platforms.",

  email: "mailto:nishantghosle7@gmail.com",

  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhopal",
    addressCountry: "IN",
  },

  url,

  sameAs: [
    "https://www.linkedin.com/in/nishant-ghosle-b28a14247",
  ],

  knowsAbout: [
    "Generative AI",
    "Agentic AI",
    "Multi-Agent Systems",
    "Retrieval-Augmented Generation",
    "Hybrid Search",
    "LLM Evaluation",
    "LangChain",
    "LangGraph",
    "MCP",
    "FastMCP",
    "Python",
    "FastAPI",
    "Node.js",
    "Express.js",
    "React",
    "TypeScript",
    "WebSockets",
    "PostgreSQL",
    "pgvector",
    "Pinecone",
    "MongoDB",
    "Redis",
    "AWS",
    "Docker",
    "Ragas",
    "LangSmith",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${serif.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        {children}
      </body>
    </html>
  );
}
