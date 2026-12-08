import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"], // Added cyrillic for Russian text
});

export const metadata: Metadata = {
  title: "I love you",
  description: "I love you my dear",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru" // Changed from 'en' to 'ru' given the context
      className={`${manrope.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}