// src/lib/discover-data.ts
// Sample trending data for the Discover leaderboard.
// Replace the array with your real on-chain / indexer query; keep the type.

export interface Collection {
  slug: string;
  name: string;
  social: string;        // follower count label, e.g. "357k" or "—"
  avatarUrl?: string;    // creator/collection avatar
  cap: string;           // market cap label, e.g. "$2.5m"
  delta: string;         // % change label WITHOUT sign, e.g. "38.6%"
  up: boolean;           // true = green/up, false = magenta/down
  vol: string;           // 24h volume label
  holders: string;       // holders label
  unverified?: boolean;
  mints: string[];       // 3 recent-mint thumbnail URLs
  spark: number[];       // 0..1 normalized series for the Past-24h sparkline
}

export const TRENDING: Collection[] = [
  { slug: "peanutpete",    name: "peanutpete",    social: "357k", cap: "$2.5m", delta: "38.6%",  up: true,  vol: "$363k", holders: "64.4k", mints: [], spark: [.28,.30,.26,.34,.32,.60,.58,.70,.82,.90] },
  { slug: "saltedcaramel", name: "saltedcaramel", social: "2m",   cap: "$84k",  delta: "1.43%",  up: false, vol: "$19k",  holders: "25.1k", mints: [], spark: [.50,.85,.42,.50,.48,.52,.50,.53,.50,.46] },
  { slug: "roastedron",    name: "roastedron",    social: "979k", cap: "$105k", delta: "20.03%", up: true,  vol: "$7k",   holders: "19k",   mints: [], spark: [.20,.35,.55,.72,.80,.83,.84,.85,.85,.86] },
  { slug: "shellshock",    name: "shellshock",    social: "—",    cap: "$16k",  delta: "12.34%", up: true,  vol: "$2k",   holders: "148",   mints: [], spark: [.40,.55,.50,.62,.58,.68,.42,.50,.66,.60] },
  { slug: "boilednuts",    name: "boilednuts",    social: "60",   cap: "$13k",  delta: "0.96%",  up: false, vol: "$343",  holders: "60",    unverified: true, mints: [], spark: [.70,.72,.71,.70,.72,.70,.30,.68,.70,.66] },
  { slug: "honeyroast",    name: "honeyroast",    social: "90",   cap: "$19k",  delta: "5.18%",  up: true,  vol: "$473",  holders: "90",    mints: [], spark: [.35,.30,.34,.32,.40,.45,.55,.62,.75,.90] },
  { slug: "dnutsdao",      name: "dnutsdao",      social: "44k",  cap: "$41k",  delta: "3.02%",  up: false, vol: "$1.2k", holders: "1.4k",  mints: [], spark: [.60,.58,.55,.50,.48,.52,.45,.43,.40,.44] },
];
