import React from "react";

interface TransitionProps {
  topColor: string;
  bottomColor: string;
  variant: "melt-drip" | "torn-paper" | "soft-wave";
  className?: string;
}

/**
 * Seamless organic dividers between sections:
 * - melt-drip: playful melted coffee/cream drips flowing downward
 * - torn-paper: tactile deckled hand-torn paper edge
 * - soft-wave: gentle fluid botanical wave
 */
export function OrganicSectionTransition({
  topColor,
  bottomColor,
  variant,
  className = "",
}: TransitionProps) {
  if (variant === "melt-drip") {
    return (
      <div
        style={{ backgroundColor: bottomColor }}
        className={`w-full overflow-hidden leading-none select-none pointer-events-none -my-[1px] relative z-20 ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-11 sm:h-16 block"
        >
          <path
            d="M0 0H1440V22C1395 22 1378 58 1345 58C1312 58 1300 20 1258 20C1216 20 1202 68 1164 68C1126 68 1114 24 1068 24C1022 24 1004 52 970 52C936 52 920 18 874 18C828 18 812 72 772 72C732 72 720 24 672 24C624 24 606 54 570 54C534 54 520 18 474 18C428 18 410 66 372 66C334 66 322 22 276 22C230 22 212 56 176 56C140 56 124 20 76 20C36 20 18 42 0 42V0Z"
            fill={topColor}
          />
        </svg>
      </div>
    );
  }

  if (variant === "torn-paper") {
    return (
      <div
        style={{ backgroundColor: bottomColor }}
        className={`w-full overflow-hidden leading-none select-none pointer-events-none -my-[1px] relative z-20 ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-8 sm:h-12 block"
        >
          <path
            d="M0 0H1440V24L1412 31L1386 19L1354 34L1324 22L1292 38L1258 20L1226 35L1192 24L1158 41L1122 21L1086 36L1052 22L1018 39L982 18L948 34L912 22L878 40L842 20L806 35L770 21L736 38L700 19L666 35L630 22L596 42L560 20L524 34L488 18L452 36L416 21L380 39L344 20L308 35L272 22L236 40L200 19L164 34L128 21L92 37L56 20L22 33L0 25V0Z"
            fill={topColor}
          />
          <path
            d="M0 25L22 33L56 20L92 37L128 21L164 34L200 19L236 40L272 22L308 35L344 20L380 39L416 21L452 36L488 18L524 34L560 20L596 42L630 22L666 35L700 19L736 38L770 21L806 35L842 20L878 40L912 22L948 34L982 18L1018 39L1052 22L1086 36L1122 21L1158 41L1192 24L1226 35L1258 20L1292 38L1324 22L1354 34L1386 19L1412 31L1440 24"
            stroke="#1E4D3B"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: bottomColor }}
      className={`w-full overflow-hidden leading-none select-none pointer-events-none -my-[1px] relative z-20 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 block"
      >
        <path
          d="M0 0H1440V26C1260 64 1080 6 900 34C720 62 540 8 360 36C180 64 90 20 0 38V0Z"
          fill={topColor}
        />
      </svg>
    </div>
  );
}
