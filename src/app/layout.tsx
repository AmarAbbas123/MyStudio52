import type { Metadata } from "next";
import { Lato, Raleway } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiveChatWidget from "@/components/LiveChatWidget";
import AnimationProvider from "@/components/AnimationProvider";
import { SITE_INFO } from "@/data/siteData";

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Home | Mystudio52",
    template: "%s | Mystudio52",
  },
  description:
    "At Mystudio52 in Arbroath, we offer bespoke solutions in framing all types of art, including photographs, posters, original canvas oil paintings, needlework and football memorabilia.",
  icons: {
    icon: SITE_INFO.heroImageUrl,
  },
  openGraph: {
    title: SITE_INFO.name,
    description:
      "Framing and protecting your treasured artwork & memories at Mystudio52 with 8+ years of bespoke conservation framing experience.",
    images: [SITE_INFO.heroImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lato.variable} ${raleway.variable}`}>
      <body className="antialiased">
        <AnimationProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <LiveChatWidget />
        </AnimationProvider>
      </body>
    </html>
  );
}
