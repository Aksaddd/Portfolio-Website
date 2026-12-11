import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aksad Hossain — Portfolio",
  description:
    "Aksad Hossain — founder of Eureka Learning and Eureka Business Solutions. Full-stack engineer building AI-assisted learning and helping local businesses put AI to work.",
  openGraph: {
    title: "Aksad Hossain — Portfolio",
    description:
      "Founder of Eureka Learning and Eureka Business Solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise font-sans antialiased bg-moss-950 text-ink">
        {children}
      </body>
    </html>
  );
}
