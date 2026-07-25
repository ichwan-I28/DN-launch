// src/components/discover/sparkline.tsx
"use client";

interface SparklineProps {
  /** normalized 0..1 series */
  data: number[];
  /** stroke + fill color (CSS color string) */
  color: string;
  className?: string;
}

/**
 * Compact Past-24h sparkline. Renders in a 100x40 viewBox stretched to the
 * cell width (preserveAspectRatio="none"); stroke stays crisp via
 * vector-effect="non-scaling-stroke". Includes a soft area fill and an end dot.
 */
export function Sparkline({ data, color, className }: SparklineProps) {
  const n = data.length;
  const pts = data.map(
    (v, i) => `${((i / (n - 1)) * 100).toFixed(1)},${(37 - v * 33).toFixed(1)}`,
  );
  const line = pts.join(" ");
  const area = `${line} 100,40 0,40`;
  const lastY = 37 - data[n - 1] * 33;
  const dotTop = `${((lastY / 40) * 100).toFixed(1)}%`;

  return (
    <div className={`relative h-[52px] ${className ?? ""}`}>
      <svg
        width="100%"
        height="52"
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        className="block"
      >
        <polygon points={area} fill={color} opacity={0.1} />
        <polyline
          points={line}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        className="absolute right-0 h-[7px] w-[7px] -translate-y-1/2 translate-x-[3px] rounded-full"
        style={{ top: dotTop, background: color }}
      />
    </div>
  );
}
