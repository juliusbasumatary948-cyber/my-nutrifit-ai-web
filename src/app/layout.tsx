import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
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
  title: "My NutriFit Ai — Intelligent Nutrition & Strength Wellness",
  description:
    "A personalized mobile nutrition companion calibrated to your goals. Harmonizing whole food meal planning, macro balance, and MuscleWiki strength routines into one calm daily ritual.",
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
    title: "My NutriFit Ai — Intelligent Nutrition & Strength Wellness",
    description: "Meet your personal nutritionist & exercise coach.",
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
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
