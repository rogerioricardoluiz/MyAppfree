import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Circle,
  Info,
  RotateCcw,
} from 'lucide-react';
import {
  PLATFORM_LOGIN_URL,
  PLAY_CONSOLE_URL,
  PLAY_STORE_STEPS,
} from '../data/siteContent';
import { PlayStoreLogo } from './PlayStoreLogo';
import { Reveal } from './Reveal';

const PROGRESS_SCALE_CLASSES = [
  'scale-x-0',
  'scale-x-[0.1667]',
  'scale-x-[0.3333]',
  'scale-x-50',
  'scale-x-[0.6667]',
  'scale-x-[0.8333]',
  'scale-x-100',
] as const;

export function PlayStoreGuideSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const currentStep = PLAY_STORE_STEPS[activeIndex];
  const totalSteps = PLAY_STORE_STEPS.length;
  const completedCount = completedIds.length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);
  const isCurrentCompleted = completedIds.includes(currentStep.id);

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="play-store" className="relative overflow-hidden py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8A83FF]/25 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#625CF6]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header with official-style Google Play Store vector logo */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <PlayStoreLogo size="md" />
            </div>

            <h2 className="mt-6 font-display text-[clamp(1.95rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
              Passo a passo para subir seu aplicativo na Play Store.
            </h2>

            <p className="mt-4 text-[1rem] leading-[1.7] text-[#A6ABC6]">
              Depois que o seu APK estiver pronto na MyAppfree, siga este roteiro prático
              para preparar os materiais, configurar sua conta no Google Play Console e
              enviar o aplicativo para revisão.
            </p>
          </Reveal>

          {/* Right action + interactive checklist counter */}
          <Reveal delay={0.08} className="flex flex-col items-start gap-4 lg:items-end">
            <a
              href={PLAY_CONSOLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#8A83FF]/28 bg-[#16152D] px-5 py-2.5 text-[0.9rem] font-semibold text-white whitespace-nowrap transition-all duration-150 hover:border-[#8A83FF]/60 hover:bg-[#1E1C3D]"
            >
              <PlayStoreLogo showWordmark={false} size="sm" />
              <span>Abrir Google Play Console</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9F99FF]" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-3 text-[0.82rem] text-[#9EA4C3]">
              <span className="tabular-nums">
                <strong className="font-semibold text-white">{completedCount}</strong> de{' '}
                {totalSteps} etapas concluídas
              </span>
              {completedCount > 0 && (
                <>
                  <span aria-hidden="true" className="text-[#4E5372]">·</span>
                  <button
                    type="button"
                    onClick={() => setCompletedIds([])}
                    className="inline-flex items-center gap-1 text-[#B7B2FF] transition-colors hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Limpar
                  </button>
                </>
              )}
            </div>
          </Reveal>
        </div>

        {/* Subtle full-width checklist progress hairline */}
        <div
          className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-[#8A83FF]/14"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progresso do checklist de publicação na Play Store"
        >
          <div
            className={`h-full origin-left bg-gradient-to-r from-[#625CF6] via-[#8A83FF] to-[#34A853] transition-transform duration-300 ease-out ${
              PROGRESS_SCALE_CLASSES[completedCount] ?? 'scale-x-100'
            }`}
          />
        </div>

        {/* Interactive Two-Column Guide */}
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left column: 6 selectable step navigation rows */}
          <Reveal className="lg:col-span-5">
            <ol className="space-y-2.5">
              {PLAY_STORE_STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                const isDone = completedIds.includes(step.id);

                return (
                  <li key={step.id}>
                    <div
                      className={`group flex items-center gap-3 rounded-xl border transition-all duration-150 ${
                        isActive
                          ? 'border-[#8A83FF]/50 bg-gradient-to-r from-[#1E1C3D]/95 to-[#15142C]/92'
                          : 'border-[#8A83FF]/13 bg-[#121124]/75 hover:border-[#8A83FF]/32 hover:bg-[#171630]/80'
                      }`}
                    >
                      {/* Main step selector */}
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-current={isActive ? 'step' : undefined}
                        className="flex min-h-[64px] flex-1 items-center gap-4 px-4 py-3.5 text-left"
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-[0.8rem] font-medium tabular-nums transition-colors ${
                            isDone
                              ? 'bg-[#34A853]/18 text-[#6EE08E]'
                              : isActive
                                ? 'bg-[#625CF6] text-white'
                                : 'bg-white/[0.04] text-[#9EA4C3] group-hover:text-white'
                          }`}
                        >
                          {isDone ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            step.number
                          )}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.73rem] text-[#8E93B2]">
                            Passo {step.number} · {step.shortLabel}
                          </span>
                          <span
                            className={`mt-0.5 block truncate font-display text-[0.98rem] font-semibold transition-colors ${
                              isActive
                                ? 'text-white'
                                : 'text-[#D6D8EC] group-hover:text-white'
                            }`}
                          >
                            {step.title}
                          </span>
                        </span>
                      </button>

                      {/* Quick checkbox toggle */}
                      <button
                        type="button"
                        onClick={() => toggleComplete(step.id)}
                        aria-pressed={isDone}
                        aria-label={
                          isDone
                            ? `Desmarcar passo ${step.number} como concluído`
                            : `Marcar passo ${step.number} como concluído`
                        }
                        className="mr-3 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#7E84A2] transition-colors hover:bg-white/[0.05] hover:text-white"
                      >
                        {isDone ? (
                          <CheckCircle2
                            className="h-5 w-5 text-[#6EE08E]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle className="h-5 w-5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          {/* Right column: Focused step detail card */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <article className="relative overflow-hidden rounded-2xl border border-[#8A83FF]/24 bg-gradient-to-b from-[#191834]/92 to-[#111023]/96 p-7 sm:p-9">
              {/* Top subtle Google Play spectrum accent hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#4285F4]/80 via-[#34A853]/70 via-60% to-[#625CF6]/80"
              />

              {/* Step metadata row (clean unboxed text) */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[0.82rem] text-[#9F99FF]">
                  <span className="font-mono font-medium tabular-nums">
                    Passo {currentStep.number} de 0{totalSteps}
                  </span>
                  <span aria-hidden="true" className="text-[#5B6082]">·</span>
                  <span className="text-[#A6ABC6]">{currentStep.shortLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleComplete(currentStep.id)}
                  aria-pressed={isCurrentCompleted}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap transition-colors ${
                    isCurrentCompleted
                      ? 'border-[#34A853]/45 bg-[#34A853]/14 text-[#8AEBA5]'
                      : 'border-[#8A83FF]/25 bg-white/[0.03] text-[#DCE0F4] hover:border-[#8A83FF]/50 hover:text-white'
                  }`}
                >
                  {isCurrentCompleted ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-[#8E93B2]" aria-hidden="true" />
                  )}
                  <span>
                    {isCurrentCompleted ? 'Etapa concluída' : 'Marcar como concluída'}
                  </span>
                </button>
              </div>

              <h3 className="mt-5 font-display text-[clamp(1.45rem,2.4vw,1.95rem)] font-bold leading-snug tracking-tight text-white">
                {currentStep.title}
              </h3>

              <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#C6C9DF]">
                {currentStep.summary}
              </p>

              {/* Actionable ordered instructions */}
              <div className="mt-7 border-t border-[#8A83FF]/14 pt-6">
                <h4 className="text-[0.82rem] font-semibold text-[#9F99FF]">
                  O que fazer nesta etapa
                </h4>
                <ol className="mt-4 space-y-3.5">
                  {currentStep.instructions.map((text, idx) => (
                    <li
                      key={text}
                      className="flex items-start gap-3.5 text-[0.93rem] leading-[1.68] text-[#B8BDD6]"
                    >
                      <span className="mt-0.5 font-mono text-[0.78rem] font-medium text-[#8A83FF] tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Practical verification items */}
              <div className="mt-7 border-t border-[#8A83FF]/14 pt-6">
                <h4 className="text-[0.82rem] font-semibold text-[#9F99FF]">
                  Itens para conferir antes de avançar
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {currentStep.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[0.9rem] leading-[1.58] text-[#DCE0F4]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8A83FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contextual guidance note */}
              <div className="mt-7 border-t border-[#8A83FF]/14 pt-5">
                <p className="flex items-start gap-2.5 text-[0.86rem] leading-[1.64] text-[#9EA4C3]">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8A83FF]"
                    aria-hidden="true"
                  />
                  <span>{currentStep.tip}</span>
                </p>
              </div>

              {/* Prev / Next step navigation controls */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#8A83FF]/14 pt-6">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#8A83FF]/22 px-4 py-2 text-[0.86rem] font-medium text-[#DCE0F4] whitespace-nowrap transition-colors hover:border-[#8A83FF]/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Passo anterior</span>
                </button>

                {activeIndex < totalSteps - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => Math.min(totalSteps - 1, prev + 1))
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#625CF6] px-5 py-2 text-[0.86rem] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#716BF8]"
                  >
                    <span>Próximo passo</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href={PLATFORM_LOGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#625CF6] px-5 py-2 text-[0.86rem] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#716BF8]"
                  >
                    <span>Acessar meu painel</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        </div>

        {/* Bottom transparent note regarding Google Play requirements & trademark */}
        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#8A83FF]/14 pt-6 text-[0.83rem] text-[#8E93B2] sm:flex-row sm:items-center">
            <p className="max-w-3xl leading-[1.64]">
              <strong className="font-medium text-[#C8CBE0]">Nota importante:</strong> o
              arquivo <span className="font-mono text-[#B7B2FF]">.APK</span> gerado na
              MyAppfree pode ser instalado e testado diretamente em dispositivos Android.
              Para publicação de novos apps na loja oficial, o Google Play Console exige
              conta de desenvolvedor aprovada, cumprimento das políticas da loja e envio
              no formato <span className="font-mono text-[#B7B2FF]">.AAB</span> (Android
              App Bundle). A aprovação e os prazos são de responsabilidade exclusiva do
              Google.
            </p>
            <p className="shrink-0 text-[0.78rem] text-[#757B99]">
              Google Play é marca registrada da Google LLC.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
