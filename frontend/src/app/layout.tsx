import { ThemeProviderWrapper } from "@/providers/themeProvider";
import { WalletAdapterProvider } from "@/providers/walletAdapterProvider";
import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { UmiProvider } from "@/providers/umiProvider";
import Header from "@/components/header";
import { Toaster } from "@/components/ui/toaster";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "dnut.fun — MPL-404 Hybrid Launchpad",
  description: "Trade $PNUT for a Nut, and back again. A dual-escrow hybrid swap on Solana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <WalletAdapterProvider>
      <UmiProvider>
        <html lang="en" className={hankenGrotesk.variable}>
          <body className="font-sans flex flex-col min-h-screen gap-4">
            <ThemeProviderWrapper>
              <div className="flex flex-col items-center pt-24 gap-4 w-full">
                <Header />
              </div>
              {children}
              <Toaster />
            </ThemeProviderWrapper>
          </body>
        </html>
      </UmiProvider>
    </WalletAdapterProvider>
  );
}
