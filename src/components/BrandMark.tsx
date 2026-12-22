export function BrandMark({
  inverted = false,
  className = "",
}: {
  inverted?: boolean;
  className?: string;
}) {
  const primary = inverted ? "#F7F6F2" : "#0B1B54";
  const sun = inverted ? "#F0D44C" : "#E5C12A";
  const palm = inverted ? "#7BC49A" : "#1B5E3A";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Costa Azahar sun */}
        <circle cx="13" cy="14" r="8.5" fill={sun} />
        {/* Architectural Mediterranean wave */}
        <path
          d="M3 25.5C8.2 21.5 13.5 21.5 18 23.8C22.5 26 27.6 26.2 33 22.8V28.5C27.4 31.4 22.2 31.4 18 29.2C13.6 26.9 8.4 27 3 30.2V25.5Z"
          fill={primary}
        />
        {/* Clean stylized coastal palm mark */}
        <path
          d="M25.5 23.2C25.5 19.2 25.8 15.8 26.4 13.1"
          stroke={palm}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M26.4 13.2C24.2 11.4 21.6 11.2 19.8 12.6M26.4 13.2C28.4 11.1 30.9 11 32.8 12.4M26.4 13.2C24.6 9.8 26.2 7.5 28.4 7M26.4 13.2C28.9 13.1 31.1 14.3 32.1 16.4M26.4 13.2C23.8 13.3 21.8 14.6 21 16.8"
          stroke={palm}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.15rem] tracking-[-0.02em] ${
            inverted ? "text-chalk" : "text-navy"
          }`}
        >
          Albert Villas
        </span>
        <span
          className={`mt-1 text-[0.65rem] tracking-[0.06em] ${
            inverted ? "text-chalk/75" : "text-ink-muted"
          }`}
        >
          Alcossebre · 1980
        </span>
      </span>
    </span>
  );
}
