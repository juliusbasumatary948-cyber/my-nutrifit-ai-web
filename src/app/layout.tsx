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
  title: "MyNutriFitAI | Meal Planner & Calorie Tracker",
  description:
    "Plan meals, track calories and macros, and log workouts in one app. MyNutriFitAI helps you build a routine around your goals.",
  keywords: [
    "My NutriFit Ai",
    "personalized nutrition",
    "macro meal planner",
    "whole food wellness",
    "guided strength exercises",
    "daily wellness ritual",
  ],
  authors: [{ name: "My NutriFit Ai Inc." }],
  icons: {
    icon: "/app-icon.jpg",
    apple: "/app-icon.jpg",
  },
  openGraph: {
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
