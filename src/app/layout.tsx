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
    default: "Home | Team Valley Picture Framing",
    template: "%s | Team Valley Picture Framing",
  },
  description:
    "At Team Valley Picture Framing, we offer high-quality bespoke framing solutions that enhance your treasured artworks and memorabilia. With over 40 years of experience, our expert craftsmanship ensures every piece is beautifully framed to last.",
  icons: {
    icon: "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209565853338-uam6egpas8x2e502z2jpq-2DC02481-3987-4887-9F14-8A4D57BAE371_250x10000.webp?alt=media&token=d212c464-7ae8-4f0e-a96c-136e7d92f410",
  },
  openGraph: {
    title: SITE_INFO.name,
    description:
      "At Team Valley Picture Framing, we offer high-quality bespoke framing solutions that enhance your treasured artworks and memorabilia.",
    images: [
      "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209565853336-76rknom39k2wwcscm5wri-6C9EE889-19E7-4226-9257-E8C94683E727_1200x10000.webp?alt=media&token=8c24bffb-9bd5-4c96-a051-8a5cc477303c",
    ],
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
