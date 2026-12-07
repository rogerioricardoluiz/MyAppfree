import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ADS_CONFIG,
  isAllowedAdUrl,
  isValidBannerKey,
  isValidNativeContainerId,
  type BannerSizeKey,
  type IframeBannerConfig,
} from '../data/adsConfig';

const BANNER_SIZE_CLASSES: Record<BannerSizeKey, string> = {
  '728x90': 'h-[90px] w-[728px]',
  '320x50': 'h-[50px] w-[320px]',
  '468x60': 'h-[60px] w-[468px]',
  '160x600': 'h-[600px] w-[160px]',
  '160x300': 'h-[300px] w-[160px]',
  '300x250': 'h-[250px] w-[300px]',
};

function useMediaQuery(query?: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (!query || typeof window === 'undefined') return true;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!query || typeof window === 'undefined') {
      setMatches(true);
      return;
    }
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/**
 * Monta o documento isolado para o iframe do banner Adsterra a partir de campos
 * validados (chave hexadecimal de 32 chars, dimensões inteiras e URL HTTPS na allowlist).
 * O isolamento por iframe evita conflito entre múltiplos `window.atOptions` na mesma página
 * e impede acesso do script de anúncio ao DOM da página principal.
 */
function buildIsolatedBannerDoc(config: IframeBannerConfig): string | null {
  if (!isValidBannerKey(config.key)) return null;
  if (!isAllowedAdUrl(config.scriptUrl)) return null;

  const safeWidth = Math.max(1, Math.floor(config.width));
  const safeHeight = Math.max(1, Math.floor(config.height));
  const safeKey = config.key.trim();
  const safeSrc = new URL(config.scriptUrl.trim())
    .toString()
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return [
    '<!doctype html>',
    '<html lang="pt-BR">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:transparent;display:flex;align-items:center;justify-content:center;}</style>',
    '</head>',
    '<body>',
    `<script>var atOptions=${JSON.stringify({
      key: safeKey,
      format: 'iframe',
      height: safeHeight,
      width: safeWidth,
      params: {},
    })};</script>`,
    `<script data-cfasync="false" src="${safeSrc}"></script>`,
    '</body>',
    '</html>',
  ].join('');
}

/**
 * Carrega uma única vez os scripts globais habilitados (SocialBar_1 e Popunder_1).
 */
export function GlobalAdScripts() {
  useEffect(() => {
    const scriptsToLoad = Object.values(ADS_CONFIG.globalScripts);
    const inserted: HTMLScriptElement[] = [];

    for (const item of scriptsToLoad) {
      if (!item.enabled) continue;
      if (!isAllowedAdUrl(item.scriptUrl)) continue;

      const selector = `script[data-adsterra-id="${item.id}"]`;
      if (document.querySelector(selector)) continue;

      const script = document.createElement('script');
      script.src = new URL(item.scriptUrl.trim()).toString();
      script.async = true;
      script.setAttribute('data-cfasync', 'false');
      script.setAttribute('data-adsterra-id', item.id);
      document.body.appendChild(script);
      inserted.push(script);
    }

    return () => {
      for (const el of inserted) {
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    };
  }, []);

  return null;
}

interface AdsterraBannerProps {
  config: IframeBannerConfig;
  mediaQuery?: string;
  className?: string;
  showLabel?: boolean;
  compact?: boolean;
}

/**
 * Renderiza um banner Adsterra (atOptions/iframe) isolado em iframe sandboxed,
 * carregando o script somente quando a media query do dispositivo estiver ativa.
 */
export function AdsterraBanner({
  config,
  mediaQuery,
  className = '',
  showLabel = true,
  compact = false,
}: AdsterraBannerProps) {
  const isViewportMatch = useMediaQuery(mediaQuery);

  const srcDoc = useMemo(() => {
    if (!config.enabled) return null;
    return buildIsolatedBannerDoc(config);
  }, [config]);

  if (!config.enabled || !isViewportMatch || !srcDoc) {
    return null;
  }

  const frameSizeClass = BANNER_SIZE_CLASSES[config.size];

  return (
    <aside
      aria-label={`Publicidade ${config.name}`}
      className={`flex flex-col items-center justify-center ${className}`}
    >
      <div
        className={`flex max-w-full flex-col items-center overflow-hidden rounded-xl border border-[#8A83FF]/12 bg-[#111022]/70 ${
          compact ? 'p-2' : 'px-3 py-2.5'
        }`}
      >
        {showLabel && (
          <span className="mb-1.5 text-[0.65rem] font-medium tracking-[0.04em] text-[#757B99] select-none">
            Publicidade
          </span>
        )}
        <iframe
          title={`Anúncio ${config.size}`}
          srcDoc={srcDoc}
          width={config.width}
          height={config.height}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          className={`block max-w-full overflow-hidden rounded-md border-0 bg-[#0D0C18]/60 ${frameSizeClass}`}
        />
      </div>
    </aside>
  );
}

/**
 * Faixa horizontal responsiva abaixo do Hero:
 * - Desktop (>= 768px): 728x90_1
 * - Mobile (< 768px): 320x50_1
 */
export function HeroBottomAdStrip() {
  const desktop = ADS_CONFIG.banners.leaderboard728x90;
  const mobile = ADS_CONFIG.banners.mobile320x50;

  if (!desktop.enabled && !mobile.enabled) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <AdsterraBanner
        config={desktop}
        mediaQuery="(min-width: 768px)"
      />
      <AdsterraBanner
        config={mobile}
        mediaQuery="(max-width: 767px)"
        compact
      />
    </div>
  );
}

/**
 * Faixa intermediária 468x60 (visível em telas >= 520px para nunca causar rolagem lateral).
 */
export function MidPageBanner468x60() {
  const config = ADS_CONFIG.banners.banner468x60;
  if (!config.enabled) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
      <AdsterraBanner
        config={config}
        mediaQuery="(min-width: 520px)"
      />
    </div>
  );
}

/**
 * Bloco Native Banner (NativeBanner_1) posicionado organicamente entre seções.
 */
export function AdsterraNativeBanner() {
  const config = ADS_CONFIG.nativeBanner;
  const hostRef = useRef<HTMLDivElement | null>(null);

  const isValid =
    config.enabled &&
    isAllowedAdUrl(config.scriptUrl) &&
    isValidNativeContainerId(config.containerId);

  useEffect(() => {
    if (!isValid || !hostRef.current) return;

    const existing = document.querySelector(
      `script[data-adsterra-id="${config.id}"]`
    );
    if (existing) return;

    const script = document.createElement('script');
    script.src = new URL(config.scriptUrl.trim()).toString();
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-adsterra-id', config.id);
    hostRef.current.appendChild(script);

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, [config.id, config.scriptUrl, isValid]);

  if (!isValid) return null;

  return (
    <aside
      aria-label="Publicidade nativa"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <div
        ref={hostRef}
        className="overflow-hidden rounded-2xl border border-[#8A83FF]/14 bg-[#121124]/75 px-4 py-4 sm:px-6"
      >
        <p className="mb-3 text-center text-[0.68rem] font-medium tracking-[0.04em] text-[#757B99] select-none">
          Publicidade
        </p>
        <div id={config.containerId} className="min-h-[84px] w-full" />
      </div>
    </aside>
  );
}

/**
 * Banners verticais laterais (160x300 à esquerda e 160x600 à direita).
 * Exibidos somente em telas largas (>= 1660px) para nunca sobrepor o conteúdo principal.
 */
export function SideRailAds() {
  const leftAd = ADS_CONFIG.banners.vertical160x300;
  const rightAd = ADS_CONFIG.banners.skyscraper160x600;
  const isWideDesktop = useMediaQuery('(min-width: 1660px)');

  if (!isWideDesktop) return null;
  if (!leftAd.enabled && !rightAd.enabled) return null;

  return (
    <>
      {leftAd.enabled && (
        <div className="fixed left-3 top-1/2 z-30 -translate-y-1/2">
          <AdsterraBanner config={leftAd} compact />
        </div>
      )}
      {rightAd.enabled && (
        <div className="fixed right-3 top-1/2 z-30 -translate-y-1/2">
          <AdsterraBanner config={rightAd} compact />
        </div>
      )}
    </>
  );
}

/**
 * Card discreto para Smartlink_1 (Direct Link).
 * Permanece completamente oculto enquanto `enabled: false` ou sem URL HTTPS válida.
 */
export function AdsterraSmartlinkCard() {
  const config = ADS_CONFIG.smartlink;

  if (!config.enabled || !isAllowedAdUrl(config.url, false)) {
    return null;
  }

  const safeHref = new URL(config.url.trim()).toString();

  return (
    <aside
      aria-label="Recomendação patrocinada"
      className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <a
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#8A83FF]/18 bg-gradient-to-r from-[#16152D]/90 to-[#111023]/92 px-6 py-5 transition-colors duration-200 hover:border-[#8A83FF]/45 sm:flex-row sm:items-center"
      >
        <div className="max-w-2xl">
          <span className="text-[0.7rem] font-medium tracking-[0.03em] text-[#8E93B2]">
            Patrocinado
          </span>
          <p className="mt-1 font-display text-[1.08rem] font-semibold text-white">
            {config.title}
          </p>
          <p className="mt-1 text-[0.88rem] leading-[1.6] text-[#A6ABC6]">
            {config.description}
          </p>
        </div>

        <span className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-[#8A83FF]/30 bg-[#1E1C3D] px-4 py-2 text-[0.86rem] font-semibold text-white whitespace-nowrap transition-colors group-hover:border-[#8A83FF]/65 group-hover:bg-[#625CF6]">
          <span>{config.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </span>
      </a>
    </aside>
  );
}
