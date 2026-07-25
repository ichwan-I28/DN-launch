// src/components/discover/trending-row.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Sparkline } from "./sparkline";
import type { Collection } from "@/lib/discover-data";

const UP = "hsl(145 63% 42%)";
const DOWN = "hsl(327 80% 55%)";

// shared grid template — must match the header row in trending-table.tsx
export const ROW_COLS =
  "grid-cols-[minmax(0,2.4fr)_1.1fr_1fr_1fr_1.5fr_1.7fr]";

function XGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 1.2h3.7l-8 9.1L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.4h2L6.5 3.3H4.3l13.3 17.3Z" />
    </svg>
  );
}

export function TrendingRow({ c }: { c: Collection }) {
  const color = c.up ? UP : DOWN;

  return (
    <Link
      href={`/discover/${c.slug}`}
      className={cn(
        "grid items-stretch gap-4 rounded-[18px] border bg-card px-[22px] py-4",
        "cursor-pointer transition hover:-translate-y-px hover:border-primary/45",
        "hover:shadow-[0_10px_28px_-16px_hsl(var(--foreground)/0.28)]",
        ROW_COLS,
      )}
    >
      {/* Collection */}
      <div className="flex min-w-0 items-center gap-[15px]">
        <span className="grid h-[52px] w-[52px] shrink-0 place-items-center overflow-hidden rounded-full border bg-muted text-[15px] font-semibold text-muted-foreground">
          {c.avatarUrl ? (
            <Image src={c.avatarUrl} alt={c.name} width={52} height={52} className="h-full w-full object-cover" />
          ) : (
            c.name.slice(0, 1).toUpperCase()
          )}
        </span>
        <div className="min-w-0">
          <div className="truncate text-[17px] font-semibold tracking-[-0.01em]">{c.name}</div>
          <div className="mt-0.5 flex items-center gap-[7px] text-[12.5px] text-muted-foreground">
            <XGlyph />
            {c.social}
            {c.unverified && (
              <span className="ml-0.5 rounded-md bg-muted px-2 py-0.5 text-[10.5px] font-semibold text-muted-foreground">
                Unverified
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Market cap + delta */}
      <div className="self-center">
        <div className="text-[16px] font-semibold tabular-nums">{c.cap}</div>
        <div className="mt-0.5 text-[13px] font-semibold tabular-nums" style={{ color }}>
          {c.up ? "▲ " : "▼ "}
          {c.delta}
        </div>
      </div>

      {/* 24h vol */}
      <div className="self-center text-[16px] font-semibold tabular-nums">{c.vol}</div>

      {/* Holders */}
      <div className="self-center text-[16px] font-semibold tabular-nums">{c.holders}</div>

      {/* Recent mints */}
      <div className="flex items-center gap-[7px] self-center">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[46px] w-[46px] shrink-0 overflow-hidden rounded-[9px] border bg-muted">
            {c.mints[i] ? (
              <Image src={c.mints[i]} alt="" width={46} height={46} className="h-full w-full object-cover" />
            ) : null}
          </span>
        ))}
      </div>

      {/* Past 24h */}
      <div className="self-center">
        <Sparkline data={c.spark} color={color} />
      </div>
    </Link>
  );
}
