import { TrendingTable } from "@/components/discover/trending-table";
import { TRENDING } from "@/lib/discover-data";

// If you fetch real data, make this an async server component and pass the
// result into <TrendingTable rows={...} />. The table itself is a client
// component (holds tab/mode UI state).
export default function DiscoverPage() {
  return <TrendingTable rows={TRENDING} />;
}
