import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aiwithak.info"),

  title: {
    default: "Anirudh Kolanupaka | AI Engineer",
    template: "%s | AIWITHAK",
  },

  description:
    "Anirudh Kolanupaka builds Python and FastAPI retrieval systems, evaluates LLM answers, and develops AI product APIs in TypeScript.",

  keywords: [
    "Anirudh Kolanupaka",
    "AIWITHAK",
    "AI Engineer",
    "Generative AI Engineer",
    "LLM Engineer",
    "RAG Engineer",
    "Agentic AI",
    "Responsible AI",
    "AI Ethics",
    "Caffeinated Professor",
    "LangChain",
    "LangGraph",
    "OpenAI",
    "Machine Learning Engineer",
  ],

  authors: [
    {
      name: "Anirudh Kolanupaka",
      url: "https://aiwithak.info",
    },
  ],

  creator: "Anirudh Kolanupaka",
  publisher: "AIWITHAK",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aiwithak.info",
    siteName: "AIWITHAK",
    title: "Anirudh Kolanupaka | AI Engineer",
    description:
      "AI engineering portfolio: course-grounded retrieval, LLM evaluation, and TypeScript APIs.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Anirudh Kolanupaka | AI Engineer",
    description:
      "AI engineering portfolio: course-grounded retrieval, LLM evaluation, and TypeScript APIs.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}