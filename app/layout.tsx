import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Next.js WordPress App",
  description: "A modern Next.js application that displays content from a WordPress site using the WordPress REST API.",
  keywords: ["WordPress", "Next.js", "shadcn/ui", "Headless CMS", "Blog", "TypeScript"],
  authors: [{ name: "next-wordpress" }],
  openGraph: {
    title: "Next.js WordPress Reader",
    description: "Latest content powered by WordPress API",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="page-transition">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
