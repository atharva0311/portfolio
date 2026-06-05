import type { Metadata } from "next";
import { DM_Sans, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atharva Shinde — AI/ML Developer & CS Engineer",
  description:
    "Computer Engineering student with 96.47% academic performance. AI/ML Developer, Python Developer, Research Author, Patent Applicant, and Competition Winner from Maharashtra, India.",
  keywords: [
    "Atharva Shinde",
    "AI ML Developer",
    "Python Developer",
    "Computer Engineering",
    "Machine Learning",
    "YOLOv8",
    "Portfolio",
  ],
  authors: [{ name: "Atharva Shashikant Shinde" }],
  openGraph: {
    title: "Atharva Shinde — AI/ML Developer",
    description: "Building advanced AI & ML systems, scalable applications, and impactful products.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${dmSans.variable} ${playfair.variable} ${jetbrains.variable} font-body bg-bg text-text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
