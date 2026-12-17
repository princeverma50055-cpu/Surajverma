import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { profileData } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const pageTitle = "Suraj Verma | Business Operations & MIS Analyst";
const pageDescription =
  "Explore the professional portfolio of Suraj Verma, a Business Operations and MIS Analyst focused on retail analytics, business intelligence, management reporting, and commercial operations.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...(profileData.siteUrl
    ? {
        metadataBase: new URL(profileData.siteUrl),
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "profile",
    locale: "en_IN",
    siteName: "Suraj Verma",
    images: [
      {
        url: profileData.images.hero.src,
        width: 1200,
        height: 1500,
        alt: profileData.images.hero.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [profileData.images.hero.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = [inter.variable, spaceGrotesk.variable].join(" ");

  return (
    <html lang="en" className={[fontVariables, "scroll-smooth"].join(" ")}>
      <body className="bg-obsidian text-ink font-sans antialiased selection:bg-highlight selection:text-obsidian overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-ink focus:bg-obsidian focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-widest focus:text-ink"
        >
          Skip to main content
        </a>
        <StructuredData />
        <ScrollProgress />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
