// The "AL." monogram, matching app/icon.svg.
export default function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="15" fill="#0b0d12" />
      <g
        fill="none"
        stroke="#fff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 46 20 18l9 28M14.6 37h10.8" />
        <path d="M36 18v28h9" />
      </g>
      <circle cx="51.5" cy="46" r="3.6" fill="#4f74ff" />
    </svg>
  );
}
