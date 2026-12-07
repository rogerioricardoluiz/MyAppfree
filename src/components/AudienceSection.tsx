import { Code2, Compass, Layers, Rocket, Store } from 'lucide-react';
import type { AudienceProfile } from '../data/siteContent';
import { AUDIENCE_PROFILES } from '../data/siteContent';
import { Reveal } from './Reveal';

const AUDIENCE_ICON_MAP: Record<AudienceProfile['icon'], typeof Rocket> = {
  rocket: Rocket,
  store: Store,
  code: Code2,
  layers: Layers,
  compass: Compass,
};

export function AudienceSection() {
  return (
    <section id="para-quem" className="relative py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8A83FF]/22 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-[0.875rem] font-medium text-[#9F99FF]">
              Para quem é a MyAppfree
            </p>
            <h2 className="mt-3.5 font-display text-[clamp(1.95rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
              Pensada para diferentes perfis de criação digital.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-md">
            <p className="text-[0.96rem] leading-[1.68] text-[#A6ABC6]">
              De projetos independentes a operações com múltiplos clientes, a plataforma
              adapta-se a quem precisa levar conteúdo web para o Android.
            </p>
          </Reveal>
        </div>

        {/* Balanced 6-column layout: 3 cards on top row, 2 wider cards on bottom row (zero orphan slot) */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {AUDIENCE_PROFILES.map((profile, index) => {
            const Icon = AUDIENCE_ICON_MAP[profile.icon];
            const isBottomRow = index >= 3;
            const spanClass = isBottomRow
              ? 'lg:col-span-3'
              : 'lg:col-span-2';
            const numberLabel = String(index + 1).padStart(2, '0');

            return (
              <Reveal key={profile.id} delay={index * 0.06} className={spanClass}>
                <article className="surface-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#625CF6]/[0.06] to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8A83FF]/22 bg-[#1B1A36] text-[#A6A0FF] transition-colors duration-200 group-hover:border-[#8A83FF]/50 group-hover:bg-[#625CF6]/25 group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[0.78rem] text-[#7C82A0] tabular-nums">
                        {numberLabel}
                      </span>
                    </div>

                    <p className="mt-6 text-[0.78rem] font-medium text-[#9F99FF]">
                      {profile.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.24rem] font-semibold leading-snug tracking-tight text-white">
                      {profile.title}
                    </h3>
                    <p className="mt-3 text-[0.93rem] leading-[1.68] text-[#A6ABC6]">
                      {profile.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
