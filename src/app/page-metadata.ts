import type { Metadata } from "next";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "MyNutriFitAI",
      type: "website",
      locale: "en_US",
      images: [{ url: "/app-icon.jpg", width: 512, height: 512, alt: "MyNutriFitAI" }],
    },
  };
}
