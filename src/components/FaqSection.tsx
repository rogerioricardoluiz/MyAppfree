import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { ADS_CONFIG } from '../data/adsConfig';
import { FAQ_ITEMS, PLATFORM_LOGIN_URL } from '../data/siteContent';
import { AdsterraBanner } from './AdSlots';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8A83FF]/22 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left heading */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[0.875rem] font-medium text-[#9F99FF]">
                Perguntas frequentes
              </p>
              <h2 className="mt-3.5 font-display text-[clamp(1.95rem,3.4vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                Dúvidas comuns sobre a MyAppfree.
              </h2>
              <p className="mt-5 max-w-md text-[0.98rem] leading-[1.7] text-[#A6ABC6]">
                Respostas diretas sobre como a plataforma funciona, geração de arquivos
                APK e acesso à sua conta.
              </p>

              <div className="mt-8 border-t border-[#8A83FF]/14 pt-6">
                <p className="text-[0.86rem] text-[#8E93B2]">
                  Já possui conta ou quer explorar o painel?
                </p>
                <a
                  href={PLATFORM_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[0.94rem] font-semibold text-[#B7B2FF] transition-colors hover:text-white"
                >
                  <span>Acessar app.myappfree.online</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <AdsterraBanner
                config={ADS_CONFIG.banners.rectangle300x250}
                className="mt-8 items-center lg:items-start"
                compact
              />
            </div>
          </Reveal>

          {/* Right accordion list */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="divide-y divide-[#8A83FF]/14 border-y border-[#8A83FF]/14">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id} className="py-1">
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex min-h-[58px] w-full items-center justify-between gap-6 py-4 text-left transition-colors"
                      >
                        <span
                          className={`font-display text-[1.08rem] font-medium leading-snug transition-colors sm:text-[1.16rem] ${
                            isOpen
                              ? 'text-white'
                              : 'text-[#DCE0F4] group-hover:text-white'
                          }`}
                        >
                          {item.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                            isOpen
                              ? 'border-[#8A83FF]/50 bg-[#625CF6]/20 text-white'
                              : 'border-[#8A83FF]/18 bg-transparent text-[#9EA4C3] group-hover:border-[#8A83FF]/40 group-hover:text-white'
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 pr-8 text-[0.95rem] leading-[1.72] text-[#A6ABC6]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
