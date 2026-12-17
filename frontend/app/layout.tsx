import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OboLearn — Learn at your own pace",
  description: "A modern learning management platform with video courses.",
  openGraph: {
    title: "OboLearn — Learn at your own pace",
    description: "A modern learning management platform with video courses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-secondary text-text-primary font-body">
        {children}
      </body>
    </html>
  );
}
