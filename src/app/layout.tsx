import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Rector: the logo / display face used on ritebali.com, served from the original font file.
const rector = localFont({
  src: "./fonts/Rector-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-rector",
  fallback: ["Times New Roman", "serif"],
});

export const metadata: Metadata = {
  title: "RITE Bali | Canggu & Pererenan Gym, Recovery & Fitness",
  description:
    "RITE is Bali's contemporary wellness sanctuary in Pererenan: gym, recovery spa, café and The Lab. Memberships, classes and personal training.",
};

export const viewport: Viewport = {
  themeColor: "#19191a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={rector.variable}>
      <body>{children}</body>
    </html>
  );
}
