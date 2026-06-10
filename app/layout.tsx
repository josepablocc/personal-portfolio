import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site } from "@/lib/site";
import "./globals.css";

const description =
  "Platform Engineer with 5+ years building cloud-native, self-service platforms across AWS, Azure, GCP, and OCI. Backend, cloud, and DevOps — focused on developer experience and observability.";

export const metadata: Metadata = {
  metadataBase: new URL("https://josecamacho.dev"),
  title: `${site.shortName} — ${site.role}`,
  description,
  keywords: [
    "Platform Engineer",
    "Backend Software Engineer",
    "Cloud Engineer",
    "DevOps Engineer",
    "Kubernetes",
    "Go",
    "Python",
    "Terraform",
    "Costa Rica",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title: `${site.shortName} — ${site.role}`,
    description,
    url: "https://josecamacho.dev",
    siteName: site.shortName,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.shortName} — ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.shortName} — ${site.role}`,
    description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#04160A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
