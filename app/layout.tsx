import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LazyMotion, domAnimation } from "motion/react";

import { profile } from "@/lib/data";
import ScrollProgress from "@/components/layout/ScrollProgress";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// TODO: confirm `metadataBase` matches the live origin after the first deploy.
// It is set to the planned production origin, consistent with robots.txt/sitemap.
export const metadata: Metadata = {
  metadataBase: new URL("https://dhanjeet.dev"),
  title: "Dhanjeet Sharma — Full Stack Developer",
  description: profile.tagline,
  keywords: [
    "Dhanjeet Sharma",
    "Full Stack Developer",
    "MERN Stack",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Web Developer Portfolio",
    "WebRTC",
    "Socket.IO",
  ],
  authors: [{ name: "Dhanjeet Sharma" }],
  creator: "Dhanjeet Sharma",
  openGraph: {
    title: "Dhanjeet Sharma — Full Stack Developer",
    description: profile.tagline,
    type: "website",
    locale: "en_US",
    siteName: "Dhanjeet Sharma",
    images: ["/og.png"],
  },
  robots: {
    index: process.env.NODE_ENV === "production",
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.svg",
    other: [
      { rel: "icon", type: "image/svg+xml", sizes: "32x32", url: "/favicon-32x32.svg" },
      { rel: "icon", type: "image/svg+xml", sizes: "16x16", url: "/favicon-16x16.svg" },
    ],
  },
};

// Next 16: themeColor is a viewport setting, not metadata.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fd" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-on-background antialiased">
        {/* No-FOUC theme bootstrap: apply saved/system theme before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.dataset.theme="dark";}}catch(e){}})();`,
          }}
        />
        <ScrollProgress />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-surface-container-lowest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary focus:shadow-lg"
        >
          Skip to content
        </a>
        {/* No-JS fallback: if scripting is disabled, force any scroll-reveal
            wrappers fully visible instead of leaving them at opacity: 0. */}
        <noscript>
          <style>{`[data-reveal] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <LazyMotion features={domAnimation}>
          {children}
        </LazyMotion>
      </body>
    </html>
  );
}
