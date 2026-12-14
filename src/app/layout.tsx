import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./site.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { CartProvider } from "../context/CartContext";
import CartDrawer from "../components/CartDrawer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mynutrifitai.com"),
  title: "MyNutriFitAI — Meal planning and movement",
  description:
    "Explore meal planning, food logging and everyday movement with MyNutriFitAI.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "My NutriFit Ai",
    "personalized nutrition",
    "macro meal planner",
    "whole food wellness",
    "MuscleWiki strength exercises",
    "daily wellness ritual",
  ],
  authors: [{ name: "My NutriFit Ai Inc." }],
  icons: {
    icon: "/app-icon.jpg",
    apple: "/app-icon.jpg",
  },
  openGraph: {
    title: "MyNutriFitAI — Meal planning and movement",
    description: "Explore the MyNutriFitAI meal planner and activity preview.",
    url: "https://mynutrifitai.com",
    siteName: "My NutriFit Ai",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/app-icon.jpg",
        width: 512,
        height: 512,
        alt: "My NutriFit Ai",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} bg-canvas text-charcoal font-sans antialiased selection:bg-sage selection:text-forest-900 min-h-screen flex flex-col`}>
        <CartProvider>
          <a className="skip-link" href="#content">Skip to content</a>
          <Header />
          <div id="content" tabIndex={-1} className="site-content">{children}</div>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
