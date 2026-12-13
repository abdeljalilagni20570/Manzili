export default function Logo({ size = 28 }) {
  return (
    <div className="logo" style={{ fontSize: size }}>
      <svg viewBox="0 0 32 28" width={size * 1.15} height={size} aria-hidden="true">
        <path d="M3 26V11L16 2l13 9v15h-6V14l-7 5-7-5v12z" fill="currentColor" />
        <rect x="14" y="8" width="2" height="2" fill="#f59e0b" />
        <rect x="17.5" y="8" width="2" height="2" fill="#f59e0b" />
      </svg>
      <span>ANZILI</span>
    </div>
  );
}
