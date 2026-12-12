import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  // latin-ext has the naira sign; vietnamese has the dotted Igbo and Yoruba vowels
  subsets: ["latin", "latin-ext", "vietnamese"],
  axes: ["opsz", "wdth"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Kingsley Okafor, product engineer",
  description:
    "Kingsley Okafor is a product engineer building fintech, commerce and AI products. Also the author of Sylar, a chess engine you can play here.",
};

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable}`}>
      <body className="font-sans" suppressHydrationWarning>
        <noscript>
          {/* everything animates in from hidden, so show it all when scripts are off */}
          <style>{`[data-preloader]{display:none!important}[style*="opacity"],[style*="transform"]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
