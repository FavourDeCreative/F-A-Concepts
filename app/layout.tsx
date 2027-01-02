import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import PageLoader from "@/components/shared/Loader";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.faconcepts.com.ng"),

  title: {
    default: "Favouritech Auto Concepts | Premium Automotive Services",
    template: "%s | Favouritech Auto Concepts",
  },

  description:
    "Favouritech Auto Concepts offers professional vehicle diagnostics, auto electrical repairs, Android screen installation, ambient lighting, car tinting, detailing, infotainment systems, and premium vehicle upgrades.",

  keywords: [
    "Favouritech Auto Concepts",
    "Auto repair",
    "Vehicle diagnostics",
    "Car tinting",
    "Vehicle upgrades",
    "Auto electrician",
    "Android screen installation",
    "Apple CarPlay",
    "Android Auto",
    "Ambient lighting",
    "Car detailing",
    "Infotainment installation",
    "Automotive workshop",
    "Nigeria",
  ],

  authors: [
    {
      name: "Favouritech Auto Concepts",
    },
  ],

  creator: "Favouritech Auto Concepts",
  publisher: "Favouritech Auto Concepts",
  category: "Automotive",

  verification: {
    other: {
      "msvalidate.01": "B734DBC791CD1DC9FA4BB8079F412896",
      "google-adsense-account": "ca-pub-8570692267419551",
    },
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Favouritech Auto Concepts",

    title: "Favouritech Auto Concepts",

    description:
      "Premium automotive diagnostics, repairs, infotainment installation, detailing, tinting and vehicle upgrades.",

    url: "https://www.faconcepts.com.ng",

    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Favouritech Auto Concepts",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Favouritech Auto Concepts",

    description:
      "Professional automotive diagnostics, repairs and vehicle upgrades.",

    images: ["/opengraph-image.jpg"],
  },

  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
        sizes: "64x64",
      },
      {
        url: "/favicon.ico",
        type: "image/x-icon",
        sizes: "32x32",
      },
    ],

    shortcut: "/favicon.ico",

    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {/* Page Loader */}
        <PageLoader />

        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        {children}

        {/* Footer */}
        <Footer />

        {/* =====================================================
            TAWK.TO LIVE CHAT
        ====================================================== */}
        {/* <Script id="tawk-to" strategy="afterInteractive">
          {`
            var Tawk_API = Tawk_API || {};
            var Tawk_LoadStart = new Date();

            (function () {
              var s1 = document.createElement("script");
              var s0 = document.getElementsByTagName("script")[0];

              s1.async = true;
              s1.src = "https://embed.tawk.to/6a484d05a52c231d489455f6/default";
              s1.charset = "UTF-8";
              s1.setAttribute("crossorigin", "*");

              s0.parentNode.insertBefore(s1, s0);
            })();
          `}
        </Script> */}

        {/* =====================================================
            PROFITABLE RATE CPM - SCRIPT 1
        ====================================================== */}
      {/*  <Script
          src="https://pl31369330.profitableratecpmnetwork.com/55/bb/46/55bb46223c35d65b9d508b7b718e21b9.js"
          strategy="afterInteractive"
        /> */}

        {/* =====================================================
            PROFITABLE RATE CPM - SCRIPT 2
        ====================================================== */}
        {/* <Script
          src="https://pl31369327.profitableratecpmnetwork.com/feaca5bfe53487c68f07b911fbe322e8/invoke.js"
          strategy="afterInteractive"
          data-cfasync="false"
        /> */}

        {/* CPM Ad Container 
        <div id="container-feaca5bfe53487c68f07b911fbe322e8" />
                  */}
        {/* =====================================================
            GOOGLE ANALYTICS
        ====================================================== */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6Q22QTQHST"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];

            function gtag() {
              dataLayer.push(arguments);
            }

            gtag("js", new Date());
            gtag("config", "G-6Q22QTQHST");
          `}
        </Script>
      </body>
    </html>
  );
}