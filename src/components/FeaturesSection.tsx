import {
  Cloud,
  FolderKanban,
  Globe,
  LayoutDashboard,
  Package,
  Palette,
  Smartphone,
  Wand2,
} from 'lucide-react';
import type { PlatformFeature } from '../data/siteContent';
import { PLATFORM_FEATURES } from '../data/siteContent';
import { Reveal } from './Reveal';

const ICON_MAP: Record<PlatformFeature['icon'], typeof Smartphone> = {
  smartphone: Smartphone,
  globe: Globe,
  palette: Palette,
  package: Package,
  layout: LayoutDashboard,
  folder: FolderKanban,
  cloud: Cloud,
  wand: Wand2,
};

function AndroidLayersSchematic() {
  return (
    <svg
      viewBox="0 0 260 112"
      fill="none"
      className="h-24 w-full max-w-[260px] shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="feat-layer-1" x1="0" y1="0" x2="260" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#625CF6" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#8A83FF" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      {/* Layered architectural planes representing Android app compilation */}
      <rect
        x="18"
        y="62"
        width="164"
        height="34"
        rx="8"
        fill="#16152D"
        stroke="#8A83FF"
        strokeOpacity="0.22"
      />
      <rect
        x="48"
        y="38"
        width="164"
        height="34"
        rx="8"
        fill="#1A1836"
        stroke="#8A83FF"
        strokeOpacity="0.34"
      />
      <rect
        x="78"
        y="14"
        width="164"
        height="34"
        rx="8"
        fill="url(#feat-layer-1)"
        stroke="#8A83FF"
        strokeOpacity="0.58"
      />
      <circle cx="98" cy="31" r="4" fill="#C4C0FF" />
      <rect x="112" y="28" width="76" height="6" rx="3" fill="#E6E4FF" fillOpacity="0.72" />
      <rect x="200" y="27" width="26" height="8" rx="4" fill="#625CF6" fillOpacity="0.85" />
    </svg>
  );
}

function WebToMobileSchematic() {
  return (
    <svg
      viewBox="0 0 260 112"
      fill="none"
      className="h-24 w-full max-w-[260px] shrink-0"
      aria-hidden="true"
    >
      {/* Browser outline */}
      <rect
        x="8"
        y="22"
        width="102"
        height="68"
        rx="9"
        fill="#15142B"
        stroke="#8A83FF"
        strokeOpacity="0.28"
      />
      <line x1="8" y1="38" x2="110" y2="38" stroke="#8A83FF" strokeOpacity="0.2" />
      <circle cx="20" cy="30" r="2" fill="#8A83FF" fillOpacity="0.5" />
      <circle cx="28" cy="30" r="2" fill="#8A83FF" fillOpacity="0.35" />
      <rect x="20" y="48" width="54" height="5" rx="2.5" fill="#8A83FF" fillOpacity="0.4" />
      <rect x="20" y="60" width="74" height="4" rx="2" fill="#A6ABC6" fillOpacity="0.22" />
      <rect x="20" y="70" width="46" height="4" rx="2" fill="#A6ABC6" fillOpacity="0.18" />

      {/* Luminous bridge */}
      <path
        d="M116 56 H178"
        stroke="#8A83FF"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path d="M172 50 L179 56 L172 62" stroke="#B7B2FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Phone outline */}
      <rect
        x="188"
        y="12"
        width="54"
        height="88"
        rx="12"
        fill="#1C1A3B"
        stroke="#8A83FF"
        strokeOpacity="0.6"
      />
      <rect x="207" y="19" width="16" height="2.5" rx="1.25" fill="#8A83FF" fillOpacity="0.45" />
      <rect x="197" y="30" width="36" height="22" rx="5" fill="#625CF6" fillOpacity="0.38" />
      <rect x="197" y="59" width="30" height="4" rx="2" fill="#E6E4FF" fillOpacity="0.55" />
      <rect x="197" y="68" width="22" height="3.5" rx="1.75" fill="#A6ABC6" fillOpacity="0.3" />
      <rect x="205" y="90" width="20" height="2.5" rx="1.25" fill="#FFFFFF" fillOpacity="0.3" />
    </svg>
  );
}

export function FeaturesSection() {
  const marqueeFeatures = PLATFORM_FEATURES.slice(0, 2);
  const standardFeatures = PLATFORM_FEATURES.slice(2);

  return (
    <section id="recursos" className="relative py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8A83FF]/22 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#625CF6]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-[0.875rem] font-medium text-[#9F99FF]">
            Recursos da plataforma
          </p>
          <h2 className="mt-3.5 font-display text-[clamp(1.95rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
            Tudo o que você precisa para começar a criar.
          </h2>
          <p className="mt-4 text-[1.02rem] leading-[1.68] text-[#A6ABC6]">
            Ferramentas essenciais reunidas em uma interface limpa para configurar,
            acompanhar e gerar seus aplicativos Android com praticidade.
          </p>
        </Reveal>

        {/* Top asymmetric marquee row (2 featured wide cards with custom schematics) */}
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {marqueeFeatures.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <Reveal key={feature.id} delay={index * 0.08}>
                <article className="surface-card group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl p-7 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#625CF6]/12 blur-[60px] transition-opacity duration-300 group-hover:opacity-100 opacity-60"
                  />

                  <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#625CF6]/16 text-[#9F99FF] transition-colors duration-200 group-hover:bg-[#625CF6]/28 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="sm:ml-auto">
                      {index === 0 ? <AndroidLayersSchematic /> : <WebToMobileSchematic />}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-[1.35rem] font-semibold leading-snug tracking-tight text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-[0.95rem] leading-[1.68] text-[#A6ABC6]">
                      {feature.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Remaining 6 platform capabilities in crisp 3-column bento grid */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {standardFeatures.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <Reveal key={feature.id} delay={(index % 3) * 0.06}>
                <article className="surface-card group flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#625CF6]/13 text-[#9F99FF] transition-colors duration-200 group-hover:bg-[#625CF6]/25 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-[1.12rem] font-semibold leading-snug tracking-tight text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-[0.92rem] leading-[1.66] text-[#A6ABC6]">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
        {/* Clean unboxed plan-limit information line */}
        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#8A83FF]/14 pt-6 text-[0.88rem] text-[#A6ABC6] sm:flex-row sm:items-center">
            <p className="leading-[1.6]">
              <span className="font-semibold text-white">Plano Free:</span> gere até{' '}
              <span className="font-semibold text-[#B7B2FF] tabular-nums">3 APKs</span>{' '}
              gratuitamente.{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#625CF6]">·</span>
              Acima de 3 APKs, disponível apenas no{' '}
              <span className="font-medium text-white">plano Premium</span>.
            </p>
            <a
              href="#planos"
              className="shrink-0 text-[0.86rem] font-medium text-[#B7B2FF] whitespace-nowrap transition-colors hover:text-white"
            >
              Ver planos →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
