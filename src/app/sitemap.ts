import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://mynutrifitai.com";
  const lastModified = new Date();

  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/shop`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/support`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/terms-and-conditions`, lastModified, changeFrequency: "monthly", priority: 0.4 },
  ];
}
