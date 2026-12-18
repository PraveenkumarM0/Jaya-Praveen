import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://jayapraveen.dev"),
  title: "Jayapraveen | Video Editor",
  description:
    "Portfolio of Jayapraveen, a Chennai-based video editor specialising in Adobe Premiere Pro — reels, YouTube edits, promotional videos and cinematic storytelling.",
  keywords: [
    "Jayapraveen",
    "Video Editor",
    "Adobe Premiere Pro Editor",
    "Reels Editor Chennai",
    "YouTube Video Editor India",
    "Cinematic Video Editing",
  ],
  authors: [{ name: "Jayapraveen" }],
  openGraph: {
    title: "Jayapraveen | Video Editor",
    description:
      "Chennai-based video editor specialising in Adobe Premiere Pro — reels, YouTube edits, promotional videos and cinematic storytelling.",
    url: "https://jayapraveen.dev",
    siteName: "Jayapraveen — Video Editor Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayapraveen | Video Editor",
    description:
      "Chennai-based video editor specialising in Adobe Premiere Pro — reels, YouTube edits, promotional videos.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("jp-theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-black text-text-primary">
        <CustomCursor />
        <WhatsAppButton />
        {children}
      </body>
    </html>
  );
}
