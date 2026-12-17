import type { Metadata } from "next";
import { Instrument_Serif, Playfair_Display, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";

/* Hub, admin and staff */
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
/* Public site */
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["400", "600", "700"] });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: "CAGS · Ceylon Academy of Gemmological Science", template: "%s · CAGS" },
  description: "Hands-on gemmology courses in Malabe, Sri Lanka, and the CAGS Hub student portal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable} ${playfair.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
