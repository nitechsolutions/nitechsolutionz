"use client";

import { CSSProperties, ReactNode, useEffect, useId, useRef, useState } from "react";

type Props = {
  children: ReactNode;
  radius?: number;   // corner radius in px
  bezel?: number;    // width of the curved edge
  strength?: number; // how far the background bends
  className?: string;
  style?: CSSProperties;
};

// Red = horizontal shift, green = vertical shift, 128 = no shift
function makeMap(w: number, h: number, radius: number, bezel: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const r = Math.min(radius, w / 2, h / 2);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - (w / 2 - r);
      const qy = Math.abs(py) - (h / 2 - r);
      const cx = Math.max(qx, 0);
      const cy = Math.max(qy, 0);
      const len = Math.hypot(cx, cy);
      const depth = r - len - Math.min(Math.max(qx, qy), 0);

      // outward direction from the nearest edge
      let nx = 0, ny = 0;
      if (len > 0) { nx = cx / len; ny = cy / len; }
      else if (qx > qy) nx = 1;
      else ny = 1;
      nx *= Math.sign(px);
      ny *= Math.sign(py);

      const t = Math.max(0, 1 - Math.max(depth, 0) / bezel);
      const bend = t * t;
      const i = (y * w + x) * 4;
      img.data[i] = 128 - nx * bend * 127;
      img.data[i + 1] = 128 - ny * bend * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

export default function LiquidGlass({
  children, radius = 32, bezel = 28, strength = 60, className, style,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const id = "lg" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [map, setMap] = useState<{ url: string; w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    // Only Chromium renders SVG filters inside backdrop-filter
    if (!el || !("userAgentData" in navigator)) return;
    const observer = new ResizeObserver(() => {
      const w = el.offsetWidth, h = el.offsetHeight;
      if (w && h) setMap({ url: makeMap(w, h, radius, bezel), w, h });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [radius, bezel]);

  const filter = map ? `url(#${id}) blur(2px) saturate(160%)` : "blur(14px) saturate(160%)";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        position: "relative",
        borderRadius: radius,
        background: "rgba(255,255,255,0.1)",
        backdropFilter: filter,
        WebkitBackdropFilter: filter,
        border: "1px solid rgba(255,255,255,0.25)",
        boxShadow:
          "inset 1px 1px 1px rgba(255,255,255,.45), inset -1px -1px 1px rgba(255,255,255,.2), 0 12px 32px rgba(0,0,0,.3)",
        ...style,
      }}
    >
      {map && (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
          <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage href={map.url} x="0" y="0" width={map.w} height={map.h} result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={strength}
              xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
}