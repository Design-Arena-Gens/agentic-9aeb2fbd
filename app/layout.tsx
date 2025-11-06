import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import clsx from "clsx";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: "Family and Friends Cycle Spot - Ride the Future",
  description:
    "Cinematic promotional experience for Family and Friends Cycle Spot, capturing the joy and freedom of cycling."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={clsx(poppins.variable, poppins.className, playfair.variable, "font-sans bg-dark text-white antialiased")}>
        <div className="noise-layer" />
        {children}
      </body>
    </html>
  );
}
