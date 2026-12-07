import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  NAV_ITEMS,
  PLATFORM_BASE_URL,
  PLATFORM_LOGIN_URL,
  SITE_URL,
} from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

type LegalTopic = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalTopic>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  return (
    <footer className="relative border-t border-[#8A83FF]/15 bg-[#0A0914]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="md:col-span-5 lg:col-span-5">
            <a
              href="#inicio"
              aria-label="MyAppfree — Início"
              className="inline-flex items-center"
            >
              <BrandLogo />
            </a>
            <p className="mt-4 font-display text-[1rem] font-medium text-white">
              MyAppfree — Transformando ideias em experiências mobile.
            </p>
            <p className="mt-3 max-w-sm text-[0.9rem] leading-[1.68] text-[#969BB8]">
              Plataforma online dedicada à criação de aplicativos Android a partir de
              sites e projetos web, com geração automatizada de arquivos APK.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-4 lg:col-span-4">
            <h2 className="font-display text-[0.9rem] font-semibold text-white">
              Navegação
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.88rem]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-0.5 text-[#9EA4C3] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#play-store"
                  className="inline-block py-0.5 text-[#9EA4C3] transition-colors hover:text-white"
                >
                  Guia Play Store
                </a>
              </li>
            </ul>
          </div>

          {/* Platform & institutional access column */}
          <div className="md:col-span-3 lg:col-span-3">
            <h2 className="font-display text-[0.9rem] font-semibold text-white">
              Plataforma
            </h2>
            <ul className="mt-4 space-y-3 text-[0.88rem]">
              <li>
                <a
                  href={PLATFORM_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#B7B2FF] transition-colors hover:text-white"
                >
                  <span>Acessar plataforma</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PLATFORM_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9EA4C3] transition-colors hover:text-white"
                >
                  app.myappfree.online
                </a>
              </li>
              <li>
                <a
                  href={SITE_URL}
                  className="text-[#7C82A0] transition-colors hover:text-[#A6ABC6]"
                >
                  myappfree.online
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom quiet legal & copyright strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#8A83FF]/12 pt-7 text-[0.82rem] text-[#7E84A2] sm:flex-row sm:items-center">
          <p>© {currentYear} MyAppfree. Todos os direitos reservados.</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="text-[#969BB8] transition-colors hover:text-white"
            >
              Política de Privacidade
            </button>
            <span aria-hidden="true" className="text-[#4B4F6B]">·</span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="text-[#969BB8] transition-colors hover:text-white"
            >
              Termos de Uso
            </button>
          </div>
        </div>
      </div>

      {/* Institutional Legal Notice Modal (avoids fabricated URLs or dead footer links) */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#8A83FF]/28 bg-[#131225] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3
                id="legal-modal-title"
                className="font-display text-[1.28rem] font-semibold text-white"
              >
                {legalModal === 'privacy'
                  ? 'Política de Privacidade'
                  : 'Termos de Uso'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Fechar aviso"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8A83FF]/20 text-[#A6ABC6] transition-colors hover:border-[#8A83FF]/45 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-[0.94rem] leading-[1.7] text-[#A6ABC6]">
              {legalModal === 'privacy'
                ? 'Esta página institucional (myappfree.online) tem finalidade exclusivamente informativa e não realiza coleta nem armazenamento de dados cadastrais de conta. Os documentos oficiais de privacidade aplicáveis ao uso do sistema são disponibilizados no ambiente da plataforma MyAppfree.'
                : 'O uso da plataforma MyAppfree, bem como a criação de projetos, geração de arquivos APK e eventuais contratações de planos, segue os Termos de Uso oficiais publicados diretamente no sistema em app.myappfree.online.'}
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="min-h-[42px] rounded-xl border border-[#8A83FF]/22 px-4 py-2 text-[0.88rem] font-medium text-[#DCE0F4] transition-colors hover:border-[#8A83FF]/45 hover:text-white"
              >
                Fechar
              </button>
              <a
                href={PLATFORM_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#625CF6] px-5 py-2 text-[0.88rem] font-semibold text-white transition-colors hover:bg-[#716BF8]"
              >
                <span>Ir para a plataforma</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
