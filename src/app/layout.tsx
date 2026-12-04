import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Cormorant_Garamond, Funnel_Display, Funnel_Sans, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
});

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
});

const anekDevanagari = Anek_Devanagari({
  variable: "--font-anek-deva",
  subsets: ["devanagari"],
  axes: ["wdth"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-tiro",
  subsets: ["devanagari", "latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "Shagunly · Invites, RSVP and shagun for every Indian ceremony",
    template: "%s · Shagunly",
  },
  description:
    "One link for your wedding, griha pravesh, naamkaran or any ceremony. Invite, RSVP, blessings and shagun by UPI.",
  applicationName: "Shagunly",
};

export const viewport: Viewport = {
  themeColor: "#5E0F22",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${funnelSans.variable} ${funnelDisplay.variable} ${anekDevanagari.variable} ${cormorant.variable} ${tiro.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
