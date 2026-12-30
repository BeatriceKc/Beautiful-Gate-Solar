interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer green gate frame */}
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="8"
          fill={inverted ? '#E4BD57' : '#0D3B2C'}
        />
        {/* Archway symbolizing the Beautiful Gate */}
        <path
          d="M10 28V17.5C10 13.0817 13.5817 9.5 18 9.5C22.4183 9.5 26 13.0817 26 17.5V28"
          stroke={inverted ? '#0D3B2C' : '#E4BD57'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Rising solar disc inside the gate */}
        <circle cx="18" cy="18.5" r="4.2" fill={inverted ? '#0D3B2C' : '#E4BD57'} />
        {/* Horizon base / clean solar array line */}
        <line
          x1="8.5"
          y1="27.5"
          x2="27.5"
          y2="27.5"
          stroke={inverted ? '#0D3B2C' : '#FFFFFF'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Subtle vertical solar ray */}
        <line
          x1="18"
          y1="11.5"
          x2="18"
          y2="6.5"
          stroke={inverted ? '#0D3B2C' : '#E4BD57'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-semibold tracking-tight leading-none ${
          inverted ? 'text-white' : 'text-[#0D3B2C]'
        }`}
      >
        Beautiful Gate <span className={inverted ? 'text-[#E4BD57]' : 'text-[#B0821A]'}>Solar</span>
      </span>
    </span>
  );
}
