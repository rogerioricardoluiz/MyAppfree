import { useState } from 'react';
import { Cpu, Send, SlidersHorizontal, Smartphone } from 'lucide-react';
import { OVERVIEW_PILLARS } from '../data/siteContent';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [SlidersHorizontal, Cpu, Send];

export function OverviewSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="sobre" className="relative py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8A83FF]/25 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric split: Editorial explanation + 3D hardware studio render */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="text-[0.875rem] font-medium text-[#9F99FF]">
              O que é a MyAppfree
            </p>
            <h2 className="mt-3.5 font-display text-[clamp(1.95rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
              A tecnologia que transforma ideias em aplicativos.
            </h2>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.72] text-[#A6ABC6]">
              A MyAppfree é uma plataforma online que permite criar aplicativos Android a
              partir de projetos e conteúdos web, utilizando ferramentas de configuração e
              geração automatizada de arquivos APK.
            </p>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-[1.72] text-[#8E93B2]">
              Em vez de lidar com etapas manuais de compilação ou configurações complexas
              no computador, você centraliza o projeto no navegador e acompanha todo o
              fluxo de forma organizada.
            </p>

            {/* Clean unboxed architectural metadata line */}
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#8A83FF]/14 pt-6">
              <div>
                <p className="font-display text-[1.35rem] font-semibold tracking-tight text-white tabular-nums">
                  Android
                </p>
                <p className="mt-1 text-[0.8rem] text-[#8E93B2]">Foco mobile dedicado</p>
              </div>
              <div>
                <p className="font-display text-[1.35rem] font-semibold tracking-tight text-white tabular-nums">
                  APK
                </p>
                <p className="mt-1 text-[0.8rem] text-[#8E93B2]">Geração automatizada</p>
              </div>
              <div>
                <p className="font-display text-[1.35rem] font-semibold tracking-tight text-white tabular-nums">
                  Web
                </p>
                <p className="mt-1 text-[0.8rem] text-[#8E93B2]">Painel no navegador</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative mx-auto aspect-square max-w-[490px] overflow-hidden rounded-3xl border border-[#8A83FF]/18 bg-[#0E0D1B]">
              {!imgFailed ? (
                <>
                  <img
                    src="/src/assets/images/hero_android_stage_1796490045800.jpg"
                    alt="Representação em 3D de smartphones Android em ambiente tecnológico violeta e escuro"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Soft vignette to blend seamlessly with #0D0C18 */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,#0D0C18_100%)] opacity-80"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#171630] to-[#0D0C18] p-8 text-center">
                  <Smartphone className="h-14 w-14 text-[#8A83FF]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    MyAppfree Android Studio
                  </p>
                  <p className="mt-1 text-sm text-[#A6ABC6]">
                    Arquitetura online para geração de APKs
                  </p>
                </div>
              )}

              {/* Subtle bottom optical scrim label */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0C18]/92 via-[#0D0C18]/45 to-transparent p-6">
                <p className="text-[0.82rem] font-medium text-[#D6D8EC]">
                  Do navegador ao dispositivo Android
                </p>
                <p className="mt-0.5 text-[0.76rem] text-[#9EA4C3]">
                  Configuração centralizada · Processamento automatizado
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Three core concepts: Crie, Gere, Publique (asymmetric editorial weighting) */}
        <div className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-12">
          {OVERVIEW_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index];
            const spanClass =
              index === 1 ? 'lg:col-span-4' : 'lg:col-span-4';
            const isMiddle = index === 1;

            return (
              <Reveal key={pillar.number} delay={index * 0.08} className={spanClass}>
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7 sm:p-8 transition-all duration-200 ${
                    isMiddle
                      ? 'border border-[#8A83FF]/32 bg-gradient-to-b from-[#1E1C3D]/90 via-[#15142C]/92 to-[#111022]/96 hover:border-[#8A83FF]/55'
                      : 'surface-card'
                  }`}
                >
                  {/* Subtle top hairline glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${
                      isMiddle ? 'via-[#8A83FF]/75' : 'via-[#8A83FF]/35'
                    } to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-100`}
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.82rem] font-medium text-[#8A83FF] tabular-nums">
                        {pillar.number}.
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#625CF6]/14 text-[#9F99FF] transition-colors duration-200 group-hover:bg-[#625CF6]/25 group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-[1.6rem] font-semibold tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-[1.68] text-[#A6ABC6]">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-8 border-t border-[#8A83FF]/12 pt-4 text-[0.8rem] text-[#8E93B2]">
                    {pillar.caption}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
