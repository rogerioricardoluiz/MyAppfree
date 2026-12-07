import { useState } from 'react';
import { ArrowRight, Smartphone } from 'lucide-react';
import { PLATFORM_LOGIN_URL } from '../data/siteContent';
import { Reveal } from './Reveal';

export function ImpactSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="impacto"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-40"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8A83FF]/25 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#8A83FF]/22 bg-[#0B0A15]">
          {/* Centered keynote-grade Android monolith visual backdrop */}
          <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex flex-col items-center justify-between px-6 py-16 text-center sm:px-12 lg:py-20">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/impact_monolith_phone_1796490047138.jpg"
                  alt="Smartphone Android futurista centralizado sob iluminação vertical violeta em fundo escuro"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center opacity-85"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(98,92,246,0.3)_0%,#0D0C18_68%)]">
                  <Smartphone className="h-24 w-24 text-[#8A83FF]/45" />
                </div>
              )}

              {/* Measured radial & vertical scrims ensuring WCAG AA contrast over the smartphone render */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0D0C18]/92 via-[#0D0C18]/38 to-[#0D0C18]/94" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_24%,#0D0C18_92%)]" />
            </div>

            {/* Subtle architectural horizontal hairline */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              aria-hidden="true"
            >
              <line
                x1="8%"
                y1="50%"
                x2="32%"
                y2="50%"
                stroke="#8A83FF"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <line
                x1="68%"
                y1="50%"
                x2="92%"
                y2="50%"
                stroke="#8A83FF"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <circle cx="32%" cy="50%" r="2.5" fill="#8A83FF" />
              <circle cx="68%" cy="50%" r="2.5" fill="#8A83FF" />
            </svg>

            {/* Top headline statement */}
            <Reveal className="relative z-10 max-w-3xl">
              <p className="text-[0.85rem] font-medium tracking-wide text-[#B7B2FF]">
                MyAppfree · Experiência mobile
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                O futuro dos aplicativos começa com uma ideia.
              </h2>
            </Reveal>

            {/* Central breathing window revealing the luminous smartphone silhouette */}
            <div className="h-36 sm:h-44 lg:h-52" aria-hidden="true" />

            {/* Bottom complementary message + single primary CTA */}
            <Reveal delay={0.1} className="relative z-10 max-w-2xl">
              <p className="text-[1.02rem] leading-[1.68] text-[#D8DAF0] sm:text-[1.12rem]">
                Não deixe sua ideia apenas na tela do computador. Dê a ela uma nova forma
                de existir no universo mobile.
              </p>

              <div className="mt-8 flex justify-center">
                <a
                  href={PLATFORM_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#625CF6] to-[#8A83FF] px-8 py-3.5 text-[0.96rem] font-semibold text-white whitespace-nowrap shadow-[0_14px_44px_-10px_rgba(98,92,246,0.75)] transition-all duration-200 hover:brightness-110 active:scale-[0.985]"
                >
                  <span>Começar agora</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
