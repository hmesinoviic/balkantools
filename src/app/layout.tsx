import AnalyticsChoice from "@/components/AnalyticsChoice";
import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header, Footer } from "@/components/Shell";
import { SITE_URL } from "@/lib/site";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BalkanTools – Besplatni online alati",
    template: "%s | BalkanTools",
  },
  description:
    "Besplatni online kalkulatori, PDF alati, QR generator, kompresor slika i drugi praktični alati bez registracije.",
  applicationName: "BalkanTools",
  openGraph: {
    title: "BalkanTools",
    description: "Besplatni online alati za svaki dan.",
    siteName: "BalkanTools",
    locale: "hr_HR",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <head>
        <meta
          name="google-adsense-account"
          content="ca-pub-7229557902062591"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7229557902062591"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
        <AnalyticsChoice><Analytics/></AnalyticsChoice>
      </body>
    </html>
  );
}
