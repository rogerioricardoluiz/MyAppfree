interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const iconClass = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textClass = size === 'sm' ? 'text-base' : 'text-[1.18rem]';
  const sloganClass = size === 'sm' ? 'text-[0.62rem]' : 'text-[0.68rem]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconClass} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="myappfree-grad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#625CF6" />
            <stop offset="100%" stopColor="#8A83FF" />
          </linearGradient>
          <linearGradient id="myappfree-stroke" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8A83FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#625CF6" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="34" height="34" rx="10" fill="#141329" stroke="url(#myappfree-stroke)" strokeWidth="1.25" />
        <path
          d="M10 25V11L18 18.2L26 11V25H22.7V17.4L18 21.6L13.3 17.4V25H10Z"
          fill="url(#myappfree-grad)"
        />
        <rect x="16.5" y="8.2" width="3" height="3" rx="1" fill="#C4C0FF" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display font-semibold tracking-tight text-white leading-none ${textClass}`}>
          MyApp<span className="text-[#8A83FF]">free</span>
        </span>
        <span className={`mt-[3px] font-sans font-medium tracking-[0.015em] text-[#A6ABC6] leading-none ${sloganClass}`}>
          Meu Aplicativo Grátis
        </span>
      </span>
    </span>
  );
}
