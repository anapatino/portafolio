import type { Metadata } from "next";
import { Urbanist, Poppins } from "next/font/google";
import "./globals.css";

import FloatingHeader from "./components/FloatingHeader";
import Footer from "./components/Footer";
import { LanguageProvider } from "./context/LanguageContext";
import Script from "next/script";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "ANAPE | Frontend Developer & UI/UX Designer",
    template: "%s | ANAPE",
  },
  description:
    "Ana's professional portfolio, Frontend Developer specializing in creating dynamic, efficient, and user-centered digital experiences.",
  keywords: [
    "Frontend Developer",
    "UI/UX Design",
    "Next.js",
    "React",
    "Web Design",
    "Anape Portfolio",
  ],
  authors: [{ name: "Ana" }],
  creator: "Ana",
  icons: {
    icon: "/logo-circle-anape.svg",
    shortcut: "/logo-circle-anape.svg",
    apple: "/logo-circle-anape.svg",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://portafolio-kappa-pied.vercel.app/",
    title: "ANAPE | Frontend Developer & UI/UX Designer",
    description: "Explore my web development and interface design projects.",
    siteName: "ANAPE Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ANAPE Portfolio Preview",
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
    <html lang='en'>
      <body
        className={`${urbanist.variable} ${poppins.variable} antialiased font-sans`}
        style={{
          fontFamily:
            "var(--font-urbanist), var(--font-poppins), Arial, Helvetica, sans-serif",
        }}
      >
        <LanguageProvider>
          <FloatingHeader />
          {children}
          <Footer />
        </LanguageProvider>
        <Script
          id="tawkto-widget"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/696f8e08742235197e52b77b/1jfds5kqn';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      </body>

    </html>
  );
}
