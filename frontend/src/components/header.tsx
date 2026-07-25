"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "./themeSwitcher";
import { cn } from "@/lib/utils";

const WalletMultiButtonDynamic = dynamic(
  async () =>
    (await import("@solana/wallet-adapter-react-ui")).WalletMultiButton,
  { ssr: false }
);

const NAV = [
  { href: "/discover", label: "Discover" },
  { href: "/", label: "Swap" },
  { href: "/escrow", label: "Manage escrow" },
];

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/72 backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-[1140px] flex-wrap items-center gap-3 px-4 lg:flex-nowrap lg:gap-5 lg:px-6">
        {/* Wordmark */}
        <Link href="/discover" className="flex select-none items-center gap-[11px]">
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[12px] border border-primary/20 bg-primary/10">
            <img src="/assets/dnut-peanut-mark.png" alt="" className="h-8 w-8 object-contain" />
          </span>
          <span className="leading-none">
            <span className="text-[22px] font-extrabold tracking-[-0.035em] lg:text-[25px]">dnut</span>
            <span className="text-[22px] font-extrabold tracking-[-0.035em] text-muted-foreground lg:text-[25px]">.fun</span>
            <span className="mt-px hidden text-[9.5px] uppercase tracking-[0.22em] text-muted-foreground lg:block">
              MPL-404 launchpad
            </span>
          </span>
        </Link>

        {/* Pill nav */}
        <nav className="order-3 flex w-full gap-1 rounded-xl bg-muted p-1 lg:order-none lg:ml-2 lg:w-auto">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "flex-1 rounded-[9px] px-2.5 py-2 text-center text-[12.5px] transition-colors lg:flex-none lg:px-4 lg:text-[13.5px]",
                  active
                    ? "bg-card font-semibold text-foreground shadow-sm"
                    : "font-medium text-muted-foreground hover:text-foreground",
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1" />

        <div className="flex items-center gap-2 lg:gap-3">
          <ThemeSwitcher />
          {/* Real wallet-adapter button — styled to match brand chrome via
              globals.css .wallet-adapter-button overrides. */}
          <WalletMultiButtonDynamic />
        </div>
      </div>
    </header>
  );
};

export default Header;
