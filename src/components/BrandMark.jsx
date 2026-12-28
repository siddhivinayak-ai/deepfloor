/**
 * Minimal geometric diamond grid mark derived directly from the DeepFloor logo.
 * Used strictly as a precision vector accent (e.g., on dark backgrounds and dividers),
 * while the official logo asset (/images/logo.png) is preserved for brand lockups.
 */
export function FloorGridMark({
  className = 'w-6 h-6',
  strokeColor = 'currentColor',
  accentCenter = false,
}) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer isometric diamond frame matching the 3x3 DeepFloor mark */}
      <polygon
        points="32,4 60,24 32,44 4,24"
        stroke={strokeColor}
        strokeWidth="3.6"
        strokeLinejoin="miter"
      />
      {/* Inner 3x3 grid lines */}
      <line x1="22.67" y1="10.67" x2="50.67" y2="30.67" stroke={strokeColor} strokeWidth="2" />
      <line x1="13.33" y1="17.33" x2="41.33" y2="37.33" stroke={strokeColor} strokeWidth="2" />
      <line x1="41.33" y1="10.67" x2="13.33" y2="30.67" stroke={strokeColor} strokeWidth="2" />
      <line x1="50.67" y1="17.33" x2="22.67" y2="37.33" stroke={strokeColor} strokeWidth="2" />
      {accentCenter && (
        <polygon
          points="32,17.4 41.2,24 32,30.6 22.8,24"
          fill="#21C5D9"
          fillOpacity="0.9"
        />
      )}
    </svg>
  );
}
