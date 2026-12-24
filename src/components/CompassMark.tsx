interface CompassMarkProps {
  className?: string;
}

/** 網站圖示：自繪羅盤（與 public/compass.svg 同一圖形），不含任何校徽或軍徽元素。 */
export function CompassMark({ className = 'w-10 h-10' }: CompassMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28.5" fill="#0F2B4F" stroke="#E2BC5B" strokeWidth="2.5" />
      <path d="M38.08 9.30L38.60 7.37M43.75 11.65L44.75 9.92M52.35 20.25L54.08 19.25M54.70 25.92L56.63 25.40M54.70 38.08L56.63 38.60M52.35 43.75L54.08 44.75M43.75 52.35L44.75 54.08M38.08 54.70L38.60 56.63M25.92 54.70L25.40 56.63M20.25 52.35L19.25 54.08M11.65 43.75L9.92 44.75M9.30 38.08L7.37 38.60M9.30 25.92L7.37 25.40M11.65 20.25L9.92 19.25M20.25 11.65L19.25 9.92M25.92 9.30L25.40 7.37" stroke="#C8A03E" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M47.91 16.09L50.03 13.97M47.91 47.91L50.03 50.03M16.09 47.91L13.97 50.03M16.09 16.09L13.97 13.97" stroke="#E2BC5B" strokeWidth="1.6" />
      <path d="M32 32L41.90 22.10L36.20 32.00ZM32 32L41.90 22.10L32.00 27.80ZM32 32L41.90 41.90L32.00 36.20ZM32 32L41.90 41.90L36.20 32.00ZM32 32L22.10 41.90L27.80 32.00ZM32 32L22.10 41.90L32.00 36.20ZM32 32L22.10 22.10L32.00 27.80ZM32 32L22.10 22.10L27.80 32.00Z" fill="#7FA3CF" />
      <path d="M32 32L32.00 11.00L28.18 28.18ZM32 32L53.00 32.00L35.82 28.18ZM32 32L32.00 53.00L35.82 35.82ZM32 32L11.00 32.00L28.18 35.82Z" fill="#F0D788" />
      <path d="M32 32L32.00 11.00L35.82 28.18ZM32 32L53.00 32.00L35.82 35.82ZM32 32L32.00 53.00L28.18 35.82ZM32 32L11.00 32.00L28.18 28.18Z" fill="#B98A2B" />
      <circle cx="32" cy="32" r="2.6" fill="#0F2B4F" stroke="#F0D788" strokeWidth="1.4" />
    </svg>
  );
}
