import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/lenis-provider";
import CursorSpotlight from "@/components/cursor-spotlight";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgentLand — Connect. Discover. Build. Deploy. Monitor.",
  description:
    "The AI adoption platform that finds what to automate, builds the agents, and runs them. Your business. Automated.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} antialiased`}>
      <body
        className="min-h-screen"
        style={{
          background: "#09090B",
          color: "#EDEDED",
          fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
        }}
      >
        <LenisProvider>
          <CursorSpotlight />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
