import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./nashivra-v3.css";
import "@fontsource/open-sauce-one/300.css";
import "@fontsource/open-sauce-one/400.css";
import "@fontsource/open-sauce-one/700.css";
import "@fontsource/fira-code/400.css";
import "@fontsource/fira-code/700.css";
import { Providers } from "@/components/Providers";
import { NASHIVRA_BRAND } from "@/data/nashivra";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "NASHIVRA — One Vision. Many Paths.",
  description:
    "Nashivra brings technology, software, education and innovation together to create meaningful opportunities and solve real-world challenges. Founded by Naveena Sunkara.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "Nashivra",
    "Nashivra Software",
    "Nashivra Tech",
    "Nashivra Education",
    "Nashivra Young Innovators Challenge",
    "Nashivra CampusOS",
    "Nashivra Learn",
    "Naveena Sunkara",
  ],
  openGraph: {
    title: "NASHIVRA — One Vision. Many Paths.",
    description:
      "Building Ideas. Empowering People. Creating Tomorrow. Technology, software, education and innovation ecosystem.",
    url: siteUrl,
    siteName: "NASHIVRA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NASHIVRA — One Vision. Many Paths.",
    description:
      "Building Ideas. Empowering People. Creating Tomorrow.",
  },
};

export const viewport: Viewport = {
  themeColor: "#081f3e",
  colorScheme: "dark",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: NASHIVRA_BRAND.name,
  url: siteUrl,
  logo: `${siteUrl}${NASHIVRA_BRAND.logoPath}`,
  description: NASHIVRA_BRAND.description,
  founder: {
    "@type": "Person",
    name: NASHIVRA_BRAND.founder.name,
    jobTitle: NASHIVRA_BRAND.founder.designation,
  },
  sameAs: NASHIVRA_BRAND.social.map((item) => item.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
