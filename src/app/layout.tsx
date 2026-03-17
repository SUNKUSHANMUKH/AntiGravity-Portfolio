import type { Metadata } from "next";
import { Chakra_Petch, Share_Tech_Mono } from "next/font/google";
import AnimatedCursor from "@/components/AnimatedCursor";
import LoadingScreen from "@/components/LoadingScreen";
import HUDOverlay from "@/components/HUDOverlay";
import SoundToggle from "@/components/SoundToggle";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-chakra-petch",
});

const shareTechMono = Share_Tech_Mono({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-share-tech-mono",
});

export const metadata: Metadata = {
  title: "Sunku Giridhar Shanmukh | Developer Portfolio",
  description: "Futuristic gamer-style portfolio for Sunku Giridhar Shanmukh. DevOps Engineer & Full Stack Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${chakraPetch.variable} ${shareTechMono.variable} dark`}>
      <body className={`font-cyber bg-dark-bg text-foreground antialiased selection:bg-neon-blue selection:text-black min-h-screen relative`}>
        <LoadingScreen />
        <AnimatedCursor />
        <HUDOverlay />
        <SoundToggle />
        {children}
      </body>
    </html>
  );
}
