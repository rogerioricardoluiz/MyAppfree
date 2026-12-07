import { ArrowUpRight, Check, Info } from 'lucide-react';
import { PLANS_DATA, PLATFORM_LOGIN_URL } from '../data/siteContent';
import { Reveal } from './Reveal';

export function PlansSection() {
  return (
    <section id="planos" className="relative py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8A83FF]/22 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/4 top-24 -z-10 h-[26rem] w-[32rem] rounded-full bg-[#625CF6]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-[0.875rem] font-medium text-[#9F99FF]">
              Planos e acesso
            </p>
            <h2 className="mt-3.5 font-display text-[clamp(1.95rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
              Estrutura preparada para cada momento do seu projeto.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="max-w-md">
            <p className="text-[0.95rem] leading-[1.68] text-[#A6ABC6]">
              Comece gratuitamente no plano Free com até 3 APKs. Para gerar acima desse
              limite, conte com o plano Premium — o valor será publicado em breve.
            </p>
          </Reveal>
        </div>

        {/* Structured commercial plan grid: 2 balanced columns (Free + Premium) */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
          {PLANS_DATA.map((plan, index) => {
            const isFeatured = Boolean(plan.featured);

            return (
              <Reveal key={plan.id} delay={index * 0.08}>
                <article
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7 sm:p-8 transition-all duration-200 ${
                    isFeatured
                      ? 'border border-[#8A83FF]/45 bg-gradient-to-b from-[#201E42]/92 via-[#16152F]/94 to-[#111023]/98 shadow-[0_24px_70px_-24px_rgba(98,92,246,0.42)] hover:border-[#8A83FF]/70'
                      : 'surface-card'
                  }`}
                >
                  {isFeatured && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#8A83FF] to-transparent"
                    />
                  )}

                  <div>
                    {/* Plan category & name */}
                    <p className="text-[0.8rem] font-medium text-[#9F99FF]">
                      {plan.category}
                    </p>
                    <h3 className="mt-2 font-display text-[1.5rem] font-semibold tracking-tight text-white">
                      {plan.name}
                    </h3>

                    {/* Price slot */}
                    <div className="mt-6 border-y border-[#8A83FF]/14 py-5">
                      <p className="text-[0.74rem] text-[#8E93B2]">Preço</p>
                      <p className="mt-1 font-display text-[1.35rem] font-semibold tracking-tight text-white tabular-nums">
                        {plan.price}
                      </p>
                      <p className="mt-1 text-[0.78rem] text-[#8E93B2]">
                        {plan.billingNote}
                      </p>
                    </div>

                    {/* App limit slot */}
                    <div className="mt-5">
                      <p className="text-[0.74rem] text-[#8E93B2]">
                        Aplicativos permitidos
                      </p>
                      <p className="mt-1 text-[0.9rem] font-medium text-[#E4E6F5]">
                        {plan.appLimit}
                      </p>
                    </div>

                    {/* Included features slot */}
                    <div className="mt-6">
                      <p className="text-[0.74rem] text-[#8E93B2]">
                        Recursos incluídos
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {plan.features.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[0.88rem] leading-[1.55] text-[#C8CBE0]"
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

                    {/* Highlights slot */}
                    <div className="mt-6 border-t border-[#8A83FF]/12 pt-5">
                      <p className="text-[0.74rem] text-[#8E93B2]">Diferenciais</p>
                      <p className="mt-1.5 text-[0.85rem] leading-[1.6] text-[#9EA4C3]">
                        {plan.highlights}
                      </p>
                    </div>
                  </div>

                  {/* Direct action button to existing platform login/plan area */}
                  <div className="mt-8">
                    <a
                      href={plan.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[0.9rem] font-semibold whitespace-nowrap transition-all duration-150 active:scale-[0.985] ${
                        isFeatured
                          ? 'bg-[#625CF6] text-white shadow-[0_10px_30px_-8px_rgba(98,92,246,0.6)] hover:bg-[#716BF8]'
                          : 'border border-[#8A83FF]/28 bg-[#181731] text-white hover:border-[#8A83FF]/60 hover:bg-[#201E40]'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Transparent commercial notice */}
        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#8A83FF]/14 pt-6 text-[0.85rem] text-[#969BB8] sm:flex-row sm:items-center">
            <p className="flex items-start gap-2.5 max-w-3xl leading-[1.6]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A83FF]" aria-hidden="true" />
              <span>
                O plano Free permite gerar até 3 APKs gratuitamente. Acima de 3 APKs, o
                uso é exclusivo do plano Premium, cujo valor e condições oficiais serão
                atualizados aqui em breve e também podem ser conferidos diretamente na sua
                conta MyAppfree.
              </span>
            </p>
            <a
              href={PLATFORM_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#B7B2FF] whitespace-nowrap transition-colors hover:text-white"
            >
              <span>Conferir na plataforma</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
