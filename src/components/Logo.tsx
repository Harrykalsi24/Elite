interface LogoProps {
  variant?: 'dark' | 'light';
  showFullLegal?: boolean;
}

export function Logo({ variant = 'dark' }: LogoProps) {
  const isLight = variant === 'light';
  const strokeColor = isLight ? '#0B0B0B' : '#171717';
  const titleColor = isLight ? 'text-[#F5F2EC]' : 'text-[#141414]';
  const subColor = isLight ? 'text-[#F5F2EC]/75' : 'text-[#171717]/75';

  return (
    <div className="inline-flex items-center gap-3 sm:gap-3.5 select-none">
      <svg
        width="68"
        height="46"
        viewBox="0 0 110 74"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 w-[56px] h-[38px] sm:w-[68px] sm:h-[46px]"
      >
        <defs>
          <linearGradient id={`eliteGold-${variant}`} x1="15" y1="10" x2="95" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6C273" />
            <stop offset="55%" stopColor="#C99D4C" />
            <stop offset="100%" stopColor="#A67C35" />
          </linearGradient>
        </defs>

        {/* Radiating contractor tools (bold filled silhouettes with crisp outline) */}
        <g fill={`url(#eliteGold-${variant})`} stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
          {/* Chainsaw (bottom-left) */}
          <path d="M8 58 L23 62 L24 57 L10 53 Q7 54 8 58 Z" />
          {/* Hammer */}
          <path d="M13 42 L26 50 L28 47 L16 39 L19 35 L15 33 L9 41 L12 43 Z" />
          {/* Faucet */}
          <path d="M22 31 L30 40 L33 38 L26 29 L29 27 L27 24 L20 29 Z" />
          {/* Paintbrush */}
          <path d="M31 21 L36 35 L39 34 L35 20 L37 16 L30 18 Z" />
          {/* Wrench */}
          <path d="M41 16 L44 31 L47 30 L44 15 Q42 13 41 16 Z" />
          {/* Paint roller (top-center) */}
          <rect x="47" y="7" width="16" height="6" rx="1.5" />
          <path d="M63 10 H66 V16 H55 V30 H52 V14 H63 Z" />
          {/* Trowel */}
          <path d="M67 16 L63 31 L66 32 L71 17 L72 13 L68 14 Z" />
          {/* Cordless drill */}
          <path d="M77 21 L70 35 L73 37 L79 25 L84 26 L85 22 L78 19 Z" />
          {/* Shovel */}
          <path d="M88 31 L77 42 L79 44 L90 33 L94 31 L91 27 Z" />
          {/* Handsaw (right) */}
          <path d="M99 42 L82 52 L84 57 L102 47 L99 42 Z" />
          {/* Bottom-right wrench/rod */}
          <path d="M97 57 L84 60 L85 63 L98 60 Z" />
        </g>

        {/* Dome base */}
        <path
          d="M21 65 A34 34 0 0 1 89 65 Z"
          fill={`url(#eliteGold-${variant})`}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Multi-gable house inside dome */}
        <path
          d="M27 64 L36 52 L40 57 L51 39 L62 53 L72 41 L84 64"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M38 64 L51 47 L62 62 L72 49 L80 64"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Chimney */}
        <path
          d="M56 43 V37 H61 V47"
          fill={`url(#eliteGold-${variant})`}
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* House windows */}
        <rect x="48" y="53" width="6" height="6" fill={strokeColor} />
        <rect x="69" y="54" width="7" height="6" fill={strokeColor} />

        {/* Ground line */}
        <path
          d="M14 66 Q55 63.5 96 66"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className={`text-[15px] sm:text-[17px] font-bold tracking-[0.03em] uppercase ${titleColor}`}>
          ELITE ELECTRICAL
        </span>
        <span className={`text-[9px] sm:text-[10px] font-medium tracking-[0.09em] uppercase mt-1 ${subColor}`}>
          AND CONTRACTING GROUP LTD.
        </span>
      </div>
    </div>
  );
}
