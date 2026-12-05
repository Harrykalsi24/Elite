interface LogoProps {
  variant?: 'dark' | 'light';
  showFullLegal?: boolean;
}

export function Logo({ variant = 'dark', showFullLegal = false }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={isLight ? '#1C1C1C' : '#171717'}
          stroke={isLight ? '#B18A4A' : 'none'}
          strokeOpacity={isLight ? 0.35 : 0}
          strokeWidth="1.5"
        />
        <g stroke="#B18A4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 40 L16 42.5 M9 38.2 L16.5 40.5" />
          <path d="M11 30 L17.5 34.5 M9.5 31.5 L12.5 27.5" />
          <path d="M16 22.5 L20.5 27 M14.5 23.5 L17.5 20.5" />
          <path d="M21 16.5 L24 23 M19.5 14 L22.5 16.5" />
          <path d="M26 13.5 L27.5 21.5" />
          <path d="M32 13 V20.5" />
          <rect x="27.5" y="8" width="9" height="3.5" rx="1" fill="#B18A4A" stroke="none" />
          <path d="M36.5 9.75 H38 V13 H32" />
          <path d="M38 14 L36.5 21.5 M38 14 L40 11.5" />
          <path d="M44 17.5 L40.5 23.5 M42.5 16 L46.5 18.5" />
          <path d="M50 23.5 L44.5 28 M49.5 21.5 L52 24.5" />
          <path d="M55.5 31.5 L47.5 35.5 M54 29 L47 33" />
        </g>
        <path
          d="M13 46 A19 19 0 0 1 51 46"
          stroke="#B18A4A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M10 46.5 Q32 45 54 46.5"
          stroke="#B18A4A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M16 44.5 L22 37.5 L24.5 40.5 L30.5 30.5 L36.5 38.5 L42.5 31.5 L49.5 44.5"
          stroke="#B18A4A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23.5 44.5 L30.5 35.5 L36.5 43.5 L42.5 36.5 L46.5 44.5"
          stroke="#B18A4A"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M33.5 31.5 V29 H36 V34"
          stroke="#B18A4A"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <rect x="29" y="38.5" width="3" height="3" stroke="#B18A4A" strokeWidth="1.2" />
        <rect x="40.5" y="39.5" width="4" height="3" stroke="#B18A4A" strokeWidth="1.2" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-semibold tracking-tight ${
            isLight ? 'text-[#F5F2EC]' : 'text-[#101010]'
          }`}
        >
          Elite Electrical
        </span>
        <span
          className={`text-[11px] tracking-[0.04em] mt-0.5 ${
            isLight ? 'text-[#F5F2EC]/65' : 'text-[#171717]/60'
          }`}
        >
          {showFullLegal ? 'and Contracting Group Ltd.' : 'Airdrie, Alberta'}
        </span>
      </div>
    </div>
  );
}
