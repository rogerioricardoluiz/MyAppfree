import { useId } from 'react';

interface PlayStoreLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function PlayStoreLogo({
  showWordmark = true,
  size = 'md',
}: PlayStoreLogoProps) {
  const clipId = useId();
  const iconSize =
    size === 'sm'
      ? 'h-5 w-5'
      : size === 'lg'
        ? 'h-9 w-9'
        : 'h-7 w-7';

  const titleSize =
    size === 'sm'
      ? 'text-[0.88rem]'
      : size === 'lg'
        ? 'text-[1.22rem]'
        : 'text-[1rem]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Recognizable Google Play multicolor triangle prism icon (inline SVG, zero external dependency) */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M7.6 3.55C6.63 3.01 5.5 3.71 5.5 4.82V35.18C5.5 36.29 6.63 36.99 7.6 36.45L34.72 21.27C35.71 20.72 35.71 19.28 34.72 18.73L7.6 3.55Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          {/* Left Blue facet */}
          <path d="M5.5 2.5L23.1 20L5.5 37.5V2.5Z" fill="#4285F4" />
          {/* Top Green facet */}
          <path d="M5.5 2.5L28.6 15.3L23.1 20L5.5 2.5Z" fill="#34A853" />
          {/* Bottom Red facet */}
          <path d="M5.5 37.5L23.1 20L28.6 24.7L5.5 37.5Z" fill="#EA4335" />
          {/* Right Yellow facet */}
          <path d="M23.1 20L28.6 15.3L36.5 20L28.6 24.7L23.1 20Z" fill="#FBBC04" />
        </g>
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-semibold tracking-tight text-white leading-none ${titleSize}`}
          >
            Google Play
          </span>
          {size !== 'sm' && (
            <span className="mt-1 text-[0.68rem] font-medium tracking-[0.015em] text-[#A6ABC6] leading-none">
              Play Console · Guia de publicação
            </span>
          )}
        </span>
      )}
    </span>
  );
}
