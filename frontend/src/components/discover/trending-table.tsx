// src/components/discover/trending-table.tsx
"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { TrendingRow, ROW_COLS } from "./trending-row";
import type { Collection } from "@/lib/discover-data";

const SUB_TABS = [
  { id: "collections", label: "Collections" },
  { id: "creators", label: "Creators" },
  { id: "nuts", label: "Nuts" },
  { id: "tags", label: "Tags" },
  { id: "traded", label: "Last traded" },
] as const;

type TabId = (typeof SUB_TABS)[number]["id"];
type TrendMode = "trending" | "top";

export function TrendingTable({ rows }: { rows: Collection[] }) {
  const [tab, setTab] = useState<TabId>("collections");
  const [mode, setMode] = useState<TrendMode>("trending");

  return (
    <div className="mx-auto max-w-[1180px] px-6 pb-24 pt-10">
      {/* Search */}
      <div className="mx-auto mb-12 flex max-w-[640px] items-center gap-3 rounded-2xl border bg-card px-[18px] py-[14px]">
        <Search className="h-[19px] w-[19px] text-muted-foreground" strokeWidth={2} />
        <input
          placeholder="Search creators, collections, or traders…"
          className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground/70"
        />
        <kbd className="rounded-md border px-[7px] py-0.5 text-[11px] font-semibold text-muted-foreground">
          ⌘K
        </kbd>
      </div>

      {/* Trending / Top */}
      <div className="mb-[26px] flex items-baseline gap-[22px]">
        {(["trending", "top"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "p-0 text-[33px] font-bold capitalize tracking-[-0.035em] transition-colors",
              mode === m ? "text-foreground" : "text-muted-foreground/55",
            )}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Sub-tabs */}
      <div className="mb-2 flex gap-[30px] overflow-x-auto border-b">
        {SUB_TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "shrink-0 border-b-2 py-[14px] text-[15px] transition-colors",
              tab === t.id
                ? "border-primary font-semibold text-foreground"
                : "border-transparent font-medium text-muted-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        {/* Column header */}
        <div className={cn("hidden min-w-[860px] gap-4 px-[22px] pb-2.5 pt-5 text-[13px] font-medium text-muted-foreground lg:grid", ROW_COLS)}>
          <span>Collection</span>
          <span>Market cap</span>
          <span>24h vol</span>
          <span>Holders</span>
          <span>Recent mints</span>
          <span className="text-right">Past 24h</span>
        </div>

        {/* Rows */}
        <div className="flex min-w-[860px] flex-col gap-3">
          {rows.map((c) => (
            <TrendingRow key={c.slug} c={c} />
          ))}
        </div>
      </div>
    </div>
  );
}
