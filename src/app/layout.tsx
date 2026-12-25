import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Loader } from "@/components/theme/Loader";
import { ScrollProgress } from "@/components/ScrollProgress";

// Self-hosted, so neither the build nor the visitor depends on Google Fonts.
// Lilita One shares the squat, hand-cut shapes of the Dev-o-lution wordmark.
const display = localFont({
  src: "../fonts/lilita-one.woff2",
  weight: "400",
  variable: "--font-lilita",
});

const text = localFont({
  src: "../fonts/hanken-grotesk.woff2",
  weight: "100 900",
  variable: "--font-hanken",
});

const mono = localFont({
  src: "../fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  preload: false,
});

export const metadata: Metadata = {
  title: "Dev-o-lution 2027 | GDG DAU",
  description:
    "GDG DAU's flagship tech event. Talks, workshops and seven tracks in Gandhinagar on 17 January 2027.",
};

export const viewport: Viewport = { themeColor: "#0c0d12", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${text.variable} ${mono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ScrollProgress />
        <Loader />
        {children}
      </body>
    </html>
  );
}
