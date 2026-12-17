"use client";

export function WatchGearSvg({
  className = "",
  teeth = 12,
  variant = "steel",
}: {
  className?: string;
  teeth?: number;
  variant?: "steel" | "gold";
}) {
  const angles = Array.from({ length: teeth }, (_, i) => (360 / teeth) * i);
  const gradId = `gear-${variant}-${teeth}`;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          {variant === "gold" ? (
            <>
              <stop offset="0%" stopColor="#F5DC8E" />
              <stop offset="45%" stopColor="#C59B27" />
              <stop offset="100%" stopColor="#8A6610" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#4A4E54" />
              <stop offset="50%" stopColor="#1F2226" />
              <stop offset="100%" stopColor="#0D0E10" />
            </>
          )}
        </linearGradient>
      </defs>
      {angles.map((deg) => (
        <rect
          key={deg}
          x="46"
          y="3"
          width="8"
          height="13"
          rx="1.5"
          fill={`url(#${gradId})`}
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle
        cx="50"
        cy="50"
        r="34"
        stroke={`url(#${gradId})`}
        strokeWidth="7"
      />
      <circle
        cx="50"
        cy="50"
        r="14"
        stroke={`url(#${gradId})`}
        strokeWidth="4.5"
      />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="18"
          x2="50"
          y2="36"
          stroke={`url(#${gradId})`}
          strokeWidth="3.5"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="4" fill="#C59B27" />
    </svg>
  );
}
