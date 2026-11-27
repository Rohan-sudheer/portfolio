import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted (OFL-licensed) so builds never depend on a network fetch.
const sans = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});

const pixel = localFont({
  src: "./fonts/Silkscreen.woff2",
  weight: "400",
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rohan Sudheer: Robotics & AI Engineer",
  description:
    "Portfolio of Rohan Sudheer: AI and robotics engineer building LLM systems, computer vision, autonomous robots and full-stack software.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${pixel.variable}`}>
      <body>{children}</body>
    </html>
  );
}
