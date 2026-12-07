import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PLATFORM_LOGIN_URL, TIMELINE_STEPS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function HowItWorksSection() {
  const [selectedStep, setSelectedStep] = useState(0);

  return (
    <section id="como-funciona" className="relative overflow-hidden py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8A83FF]/22 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#625CF6]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.875rem] font-medium text-[#9F99FF]">
            Como funciona
          </p>
          <h2 className="mt-3.5 font-display text-[clamp(1.95rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
            Quatro etapas entre a sua ideia e o arquivo APK.
          </h2>
          <p className="mt-4 text-[1rem] leading-[1.68] text-[#A6ABC6]">
            Um fluxo tecnológico direto, transparente e guiado do login ao download do
            aplicativo Android.
          </p>
        </Reveal>

        {/* Horizontal luminous technological flow (desktop) / Vertical connected spine (mobile) */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop luminous pipeline track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[2.1rem] hidden h-[2px] overflow-hidden bg-[#8A83FF]/18 lg:block"
          >
            <div className="animate-beam-travel h-full w-1/3 bg-gradient-to-r from-transparent via-[#8A83FF] to-transparent" />
          </div>

          {/* Mobile vertical spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-[1.65rem] top-10 w-px bg-gradient-to-b from-[#625CF6]/60 via-[#8A83FF]/35 to-[#625CF6]/20 lg:hidden"
          />

          <ol className="grid gap-6 lg:grid-cols-4 lg:gap-5">
            {TIMELINE_STEPS.map((step, index) => {
              const isSelected = selectedStep === index;
              const isCompletedOrCurrent = index <= selectedStep;

              return (
                <Reveal key={step.number} delay={index * 0.08}>
                  <li className="relative flex h-full gap-5 lg:flex-col lg:gap-0">
                    {/* Interactive node marker */}
                    <div className="relative z-10 flex shrink-0 lg:mb-7 lg:justify-center">
                      <button
                        type="button"
                        onClick={() => setSelectedStep(index)}
                        aria-pressed={isSelected}
                        aria-label={`Etapa ${step.number}: ${step.title}`}
                        className={`flex h-[3.3rem] w-[3.3rem] items-center justify-center rounded-2xl border font-mono text-[0.95rem] font-medium tabular-nums transition-all duration-200 lg:h-[4.2rem] lg:w-[4.2rem] ${
                          isSelected
                            ? 'border-[#B4AEFF] bg-[#625CF6] text-white shadow-[0_0_32px_rgba(98,92,246,0.58)]'
                            : isCompletedOrCurrent
                              ? 'border-[#8A83FF]/50 bg-[#1B1939] text-[#D7D4FF] hover:border-[#8A83FF]'
                              : 'border-[#8A83FF]/22 bg-[#131226] text-[#9EA4C3] hover:border-[#8A83FF]/45 hover:text-white'
                        }`}
                      >
                        {step.number}
                      </button>
                    </div>

                    {/* Step Card */}
                    <button
                      type="button"
                      onClick={() => setSelectedStep(index)}
                      className={`group flex w-full flex-1 flex-col rounded-2xl border p-6 text-left transition-all duration-200 ${
                        isSelected
                          ? 'border-[#8A83FF]/48 bg-gradient-to-b from-[#1D1B3B]/92 to-[#131226]/95'
                          : 'border-[#8A83FF]/14 bg-[#131225]/78 hover:border-[#8A83FF]/32'
                      }`}
                    >
                      <span className="font-mono text-[0.74rem] text-[#8A83FF] tabular-nums">
                        Etapa {step.number}
                      </span>
                      <h3 className="mt-2 font-display text-[1.18rem] font-semibold leading-snug tracking-tight text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-[0.92rem] font-medium text-[#D6D8EC]">
                        {step.summary}
                      </p>
                      <p className="mt-2 text-[0.86rem] leading-[1.64] text-[#969BB8]">
                        {step.detail}
                      </p>
                    </button>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>

        {/* Bottom flow summary CTA */}
        <Reveal delay={0.18} className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <a
            href={PLATFORM_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[46px] items-center gap-2 text-[0.95rem] font-medium text-[#B7B2FF] transition-colors hover:text-white"
          >
            <span>Iniciar sua primeira etapa na plataforma</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          <span aria-hidden="true" className="hidden text-[#4E5372] sm:inline">·</span>
          <a
            href="#play-store"
            className="inline-flex min-h-[46px] items-center gap-2 text-[0.92rem] font-medium text-[#A6ABC6] transition-colors hover:text-white"
          >
            <span>Já tem o APK? Ver guia da Play Store ↓</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
