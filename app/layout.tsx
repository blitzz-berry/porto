import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Alief Ilham Ramadhimas | Full-Stack & Mobile Developer",
  description:
    "Personal developer portfolio for Alief Ilham Ramadhimas, focused on full-stack web, mobile apps, web security, and system architecture.",
  openGraph: {
    title: "Alief Ilham Ramadhimas | Developer Portfolio",
    description:
      "Projects, skills, education, and contact details for internship, full-time, and freelance opportunities.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
