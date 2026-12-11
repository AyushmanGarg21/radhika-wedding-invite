"use client";

import Image from "next/image";

export function SilkRibbonBow({
  isTriggered,
  onTrigger,
}: {
  isTriggered: boolean;
  onTrigger: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onTrigger}
      disabled={isTriggered}
      aria-label="Untie wedding ribbon"
      className="group relative block w-full touch-manipulation select-none focus:outline-none disabled:pointer-events-none"
      style={{ perspective: "900px" }}
    >
      {/* Aspect container matching 624:500 halves placed side-by-side */}
      <div className="relative w-full aspect-[1248/500]">
        {/* Left Satin Ribbon Half (strap + hanging tail) */}
        <div
          data-ribbon="left-ribbon"
          className="absolute left-0 top-0 w-[50.8%] aspect-[624/500] will-change-transform"
          style={{
            filter: "drop-shadow(0 8px 14px rgba(32, 4, 14, 0.44))",
          }}
        >
          <Image
            src="/images/ribbon-left.png"
            alt="Left burgundy satin ribbon"
            fill
            preload
            sizes="(max-width: 480px) 52vw, 225px"
            className="object-contain object-left-top pointer-events-none select-none"
            draggable={false}
          />
        </div>

        {/* Right Satin Ribbon Half (strap + hanging tail) */}
        <div
          data-ribbon="right-ribbon"
          className="absolute right-0 top-0 w-[50.8%] aspect-[624/500] will-change-transform"
          style={{
            filter: "drop-shadow(0 8px 14px rgba(32, 4, 14, 0.44))",
          }}
        >
          <Image
            src="/images/ribbon-right.png"
            alt="Right burgundy satin ribbon"
            fill
            preload
            sizes="(max-width: 480px) 52vw, 225px"
            className="object-contain object-right-top pointer-events-none select-none"
            draggable={false}
          />
        </div>

        {/* Center Satin Knot */}
        <div
          data-ribbon="center-knot"
          className="absolute left-1/2 top-[12.7%] w-[9.6%] aspect-[82/86] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{
            filter: "drop-shadow(0 6px 12px rgba(24, 2, 10, 0.55))",
          }}
        >
          <Image
            src="/images/ribbon-knot.png"
            alt="Center satin ribbon knot"
            fill
            preload
            sizes="48px"
            className="object-contain pointer-events-none select-none"
            draggable={false}
          />
        </div>
      </div>
    </button>
  );
}
