import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "M N Alam Siddiqui | Backend & Full-Stack Software Engineer",
  description:
    "Portfolio of M N Alam Siddiqui — Backend Developer at EndowTech specializing in PHP, Laravel ERP systems, Next.js, ASP.NET Core, SQA, and Cybersecurity.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${spaceGrotesk.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#010302] text-[#F8F8F8] selection:bg-[#00F815]/25 selection:text-[#00F815]">
        {children}
      </body>
    </html>
  );
}
