import React, { useId } from "react";

export function SnowRefLogo({ compact = false }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `srCircleGrad_${uid}`;

  return (
    <svg
      className="brand-svg"
      viewBox="0 0 360 96"
      fill="none"
      aria-label="Snow Ref — Aapke AC ka Dost!"
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#29ABE2" />
          <stop offset="55%" stopColor="#1895D4" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="35" fill={`url(#${gradId})`} />
      <path
        d="M21 15C28 29 36 41 44 45L33 49C45 57 59 68 77 77C64 63 54 51 48 47L58 43C45 36 33 26 21 15Z"
        fill="#0B192C"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <text
        x="100"
        y="54"
        fontFamily="'Outfit', sans-serif"
        fontSize="40"
        fontWeight="700"
        fontStyle="italic"
        letterSpacing="-0.8"
        fill="#0B192C"
      >
        Snow
      </text>
      <text
        x="214"
        y="54"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="42"
        fontWeight="700"
        fontStyle="italic"
        fill="#1895D4"
      >
        Ref
      </text>
      {!compact && (
        <text
          x="102"
          y="79"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontSize="14.5"
          fontWeight="600"
          fontStyle="italic"
          letterSpacing="0.3"
          fill="#334155"
        >
          Aapke AC ka Dost!
        </text>
      )}
    </svg>
  );
}
