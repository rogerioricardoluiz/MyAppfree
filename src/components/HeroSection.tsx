import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  Package,
  Palette,
  Smartphone,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PLATFORM_LOGIN_URL } from '../data/siteContent';

type PreviewTab = 'identity' | 'web' | 'apk';

interface PreviewAccent {
  id: string;
  label: string;
  swatchClass: string;
  headerClass: string;
  iconBoxClass: string;
  iconTextClass: string;
  buttonClass: string;
}

const PREVIEW_ACCENTS: PreviewAccent[] = [
  {
    id: 'violet',
    label: 'Violeta',
    swatchClass: 'bg-[#625CF6]',
    headerClass:
      'border border-[#8A83FF]/30 bg-gradient-to-br from-[#625CF6]/25 to-[#0D0C18]/70',
    iconBoxClass: 'bg-gradient-to-br from-[#625CF6] to-[#8A83FF]',
    iconTextClass: 'text-[#8A83FF]',
    buttonClass: 'bg-gradient-to-r from-[#625CF6] to-[#8A83FF]',
  },
  {
    id: 'indigo',
    label: 'Índigo',
    swatchClass: 'bg-[#4F6DF5]',
    headerClass:
      'border border-[#7D96FF]/30 bg-gradient-to-br from-[#4F6DF5]/25 to-[#0D0C18]/70',
    iconBoxClass: 'bg-gradient-to-br from-[#4F6DF5] to-[#7D96FF]',
    iconTextClass: 'text-[#7D96FF]',
    buttonClass: 'bg-gradient-to-r from-[#4F6DF5] to-[#7D96FF]',
  },
  {
    id: 'plum',
    label: 'Ametista',
    swatchClass: 'bg-[#7C5CFA]',
    headerClass:
      'border border-[#A790FF]/30 bg-gradient-to-br from-[#7C5CFA]/25 to-[#0D0C18]/70',
    iconBoxClass: 'bg-gradient-to-br from-[#7C5CFA] to-[#A790FF]',
    iconTextClass: 'text-[#A790FF]',
    buttonClass: 'bg-gradient-to-r from-[#7C5CFA] to-[#A790FF]',
  },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<PreviewTab>('identity');
  const [sampleName, setSampleName] = useState('Meu Projeto');
  const [selectedAccent, setSelectedAccent] = useState<PreviewAccent>(PREVIEW_ACCENTS[0]);
  const [bgLoaded, setBgLoaded] = useState(true);

  const sanitizedSlug =
    sampleName
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'meu-projeto';

  const packageId = `com.${sanitizedSlug.replace(/-/g, '')}.app`;
  const apkFilename = `${sanitizedSlug}.apk`;

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-16 lg:pt-24 lg:pb-24"
    >
      {/* Background atmospheric glass refraction image with seamless mask */}
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        {bgLoaded && (
          <img
            src="/src/assets/images/ambient_glass_prism_1796490047144.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgLoaded(false)}
            className="h-full w-full object-cover opacity-35 mix-blend-screen"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0C18]/75 via-[#0D0C18]/55 to-[#0D0C18]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C18] via-[#0D0C18]/65 to-transparent" />
      </div>

      {/* Architectural laboratory grid and subtle ambient illumination */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-lab-grid [mask-image:radial-gradient(ellipse_75%_65%_at_55%_40%,#000_25%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[34rem] w-[48rem] -translate-x-1/2 rounded-full bg-[#625CF6]/18 blur-[130px] animate-glow-breathe"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[8%] -z-10 h-[26rem] w-[26rem] rounded-full bg-[#8A83FF]/12 blur-[120px]"
        aria-hidden="true"
      />

      {/* Discrete floating coordinate particles (pure SVG, zero CPU overhead) */}
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-45"
        aria-hidden="true"
      >
        <circle cx="14%" cy="28%" r="1.5" fill="#8A83FF" opacity="0.5" />
        <circle cx="42%" cy="18%" r="1" fill="#C4C0FF" opacity="0.4" />
        <circle cx="88%" cy="24%" r="1.8" fill="#8A83FF" opacity="0.55" />
        <circle cx="78%" cy="76%" r="1.4" fill="#625CF6" opacity="0.6" />
        <circle cx="52%" cy="84%" r="1.2" fill="#A6ABC6" opacity="0.35" />
        <circle cx="9%" cy="72%" r="1.2" fill="#8A83FF" opacity="0.35" />
      </svg>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition & conversion */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-[0.875rem] font-medium tracking-wide text-[#9F99FF]"
            >
              Seu projeto · Seu aplicativo · Sua experiência mobile
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-[clamp(2.35rem,4.6vw,4.15rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white"
            >
              Sua ideia merece virar um{' '}
              <span className="bg-gradient-to-r from-[#8A83FF] via-[#B4AEFF] to-[#625CF6] bg-clip-text text-transparent">
                aplicativo.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-[1.05rem] leading-[1.68] text-[#A6ABC6] sm:text-[1.125rem]"
            >
              Crie aplicativos Android de forma simples, rápida e inteligente. Transforme
              sites, projetos e ideias em experiências mobile com a MyAppfree.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href={PLATFORM_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#625CF6] to-[#746EFF] px-7 py-3.5 text-[0.95rem] font-semibold text-white whitespace-nowrap shadow-[0_12px_36px_-10px_rgba(98,92,246,0.68)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_16px_44px_-8px_rgba(138,131,255,0.65)] active:scale-[0.985]"
              >
                <span>Começar agora</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#recursos"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#8A83FF]/25 bg-[#15142B]/70 px-6 py-3.5 text-[0.95rem] font-medium text-[#E4E6F5] whitespace-nowrap backdrop-blur-md transition-all duration-200 hover:border-[#8A83FF]/55 hover:bg-[#1B1A36] hover:text-white"
              >
                <span>Conhecer a plataforma</span>
                <ArrowDown className="h-4 w-4 shrink-0 text-[#8A83FF]" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Subtle unboxed capabilities highlight line */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#8A83FF]/12 pt-6 text-[0.84rem] text-[#8E93B2]"
            >
              <span>Acesso 100% online</span>
              <span aria-hidden="true" className="text-[#625CF6]">·</span>
              <span>Projetos web para Android</span>
              <span aria-hidden="true" className="text-[#625CF6]">·</span>
              <span>Geração automatizada de APK</span>
            </motion.div>
          </div>

          {/* Right column: Futuristic 3D-perspective interactive Android smartphone showcase */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6 xl:col-span-6"
          >
            <div className="relative mx-auto max-w-[540px] py-4 sm:py-8">
              {/* Luminous circular orbital arcs behind the smartphone */}
              <svg
                viewBox="0 0 520 520"
                fill="none"
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="orbit-arc-1" x1="60" y1="60" x2="460" y2="460" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#8A83FF" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#625CF6" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#8A83FF" stopOpacity="0.32" />
                  </linearGradient>
                  <radialGradient id="orbit-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#625CF6" stopOpacity="0.24" />
                    <stop offset="65%" stopColor="#625CF6" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#0D0C18" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="260" cy="260" r="245" fill="url(#orbit-glow)" />
                <circle
                  cx="260"
                  cy="260"
                  r="212"
                  stroke="url(#orbit-arc-1)"
                  strokeWidth="1"
                  strokeDasharray="6 8"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="164"
                  stroke="#8A83FF"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />
                {/* Luminous connector traces to floating cards */}
                <path
                  d="M92 152 H148 L168 176"
                  stroke="#8A83FF"
                  strokeOpacity="0.42"
                  strokeWidth="1"
                />
                <path
                  d="M428 334 H370 L352 312"
                  stroke="#625CF6"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
                <circle cx="168" cy="176" r="2.5" fill="#8A83FF" />
                <circle cx="352" cy="312" r="2.5" fill="#8A83FF" />
              </svg>

              {/* Floating translucent panel — Top Left: Web-to-Android flow */}
              <div className="surface-glass animate-float-slow absolute -left-1 top-10 z-20 hidden w-44 rounded-xl p-3.5 shadow-[0_20px_50px_rgba(4,4,12,0.65)] sm:block">
                <div className="flex items-center gap-2 text-[0.75rem] font-medium text-[#C8C6E8]">
                  <Globe className="h-3.5 w-3.5 text-[#8A83FF]" aria-hidden="true" />
                  <span>Projeto Web</span>
                </div>
                <p className="mt-1.5 truncate font-mono text-[0.72rem] text-[#9EA4C3]">
                  https://{sanitizedSlug}.online
                </p>
                <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#625CF6] to-[#8A83FF]" />
                </div>
              </div>

              {/* Floating translucent panel — Bottom Right: APK Output */}
              <div className="surface-glass animate-float-delayed absolute -right-1 bottom-20 z-20 hidden w-48 rounded-xl p-3.5 shadow-[0_20px_50px_rgba(4,4,12,0.65)] sm:block">
                <div className="flex items-center justify-between text-[0.75rem] font-medium text-[#C8C6E8]">
                  <span className="inline-flex items-center gap-1.5">
                    <Package className="h-3.5 w-3.5 text-[#8A83FF]" aria-hidden="true" />
                    Pacote Android
                  </span>
                  <span className="font-mono text-[0.68rem] text-[#8A83FF]">.APK</span>
                </div>
                <p className="mt-1.5 truncate font-mono text-[0.72rem] text-white">
                  {apkFilename}
                </p>
                <p className="mt-1 truncate font-mono text-[0.66rem] text-[#7C82A0]">
                  {packageId}
                </p>
              </div>

              {/* Floating compact technical motif — Top Right: Code & Automation */}
              <div className="surface-glass animate-float-delayed absolute right-4 top-16 z-10 hidden items-center gap-2 rounded-lg px-3 py-2 text-[0.72rem] text-[#A6ABC6] md:flex">
                <Code2 className="h-3.5 w-3.5 text-[#8A83FF]" aria-hidden="true" />
                <span>Automação Android</span>
              </div>

              {/* Floating compact technical motif — Bottom Left: Layers */}
              <div className="surface-glass animate-float-slow absolute left-5 bottom-24 z-10 hidden items-center gap-2 rounded-lg px-3 py-2 text-[0.72rem] text-[#A6ABC6] md:flex">
                <Cpu className="h-3.5 w-3.5 text-[#8A83FF]" aria-hidden="true" />
                <span>Geração em nuvem</span>
              </div>

              {/* Central 3D-perspective futuristic Android smartphone */}
              <div className="relative mx-auto w-[288px] sm:w-[310px] [perspective:1200px]">
                <div className="relative rounded-[2.6rem] bg-[linear-gradient(145deg,rgba(138,131,255,0.62)_0%,rgba(98,92,246,0.22)_38%,rgba(255,255,255,0.08)_70%,rgba(138,131,255,0.4)_100%)] p-[2px] shadow-[0_32px_90px_-18px_rgba(98,92,246,0.42),0_28px_60px_rgba(0,0,0,0.85)] transition-transform duration-500 [transform:rotateY(-7deg)_rotateX(3deg)] hover:[transform:rotateY(-2deg)_rotateX(1deg)]">
                  {/* Side hardware buttons */}
                  <span
                    aria-hidden="true"
                    className="absolute -right-[3px] top-28 h-12 w-[3px] rounded-r bg-[#8A83FF]/45"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-[3px] top-44 h-8 w-[3px] rounded-r bg-[#8A83FF]/35"
                  />

                  {/* Matte obsidian chassis */}
                  <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0F0E1D] p-3">
                    {/* Inner OLED Screen */}
                    <div className="relative flex min-h-[472px] flex-col overflow-hidden rounded-[1.95rem] border border-white/[0.06] bg-gradient-to-b from-[#171630] via-[#111024] to-[#0D0C18]">
                      {/* Android minimal camera punch-hole & subtle top bar */}
                      <div className="flex items-center justify-between px-5 pb-2 pt-3 text-[0.68rem] font-medium text-[#A6ABC6]">
                        <span className="font-mono tabular-nums">Android</span>
                        <span
                          aria-hidden="true"
                          className="h-3 w-3 rounded-full border border-white/10 bg-[#07060F]"
                        />
                        <span className="font-mono text-[#8A83FF]">APK</span>
                      </div>

                      {/* App Header inside phone */}
                      <div
                        className={`mx-3.5 mt-1 rounded-2xl p-4 transition-colors duration-300 ${selectedAccent.headerClass}`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-lg transition-colors duration-300 ${selectedAccent.iconBoxClass}`}
                          >
                            <Smartphone className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-display text-[0.98rem] font-semibold text-white">
                              {sampleName.trim() || 'Meu Projeto'}
                            </p>
                            <p className="truncate font-mono text-[0.67rem] text-[#A6ABC6]">
                              {packageId}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Dynamic Interactive Screen Content */}
                      <div className="flex flex-1 flex-col justify-between px-4 pb-5 pt-4">
                        {activeTab === 'identity' && (
                          <div className="space-y-4">
                            <div>
                              <label
                                htmlFor="hero-sample-app-name"
                                className="block text-[0.7rem] font-medium text-[#A6ABC6]"
                              >
                                Nome do aplicativo (simulação)
                              </label>
                              <input
                                id="hero-sample-app-name"
                                type="text"
                                maxLength={24}
                                value={sampleName}
                                onChange={(e) => setSampleName(e.target.value)}
                                placeholder="Digite o nome"
                                className="mt-1.5 w-full rounded-lg border border-[#8A83FF]/25 bg-[#0D0C18]/80 px-3 py-2 text-[0.82rem] text-white placeholder:text-[#6B7090] transition-colors focus:border-[#8A83FF] focus:outline-none"
                              />
                            </div>

                            <div>
                              <span className="block text-[0.7rem] font-medium text-[#A6ABC6]">
                                Cor de destaque
                              </span>
                              <div className="mt-2 flex items-center gap-2.5">
                                {PREVIEW_ACCENTS.map((accent) => {
                                  const selected = accent.id === selectedAccent.id;
                                  return (
                                    <button
                                      key={accent.id}
                                      type="button"
                                      onClick={() => setSelectedAccent(accent)}
                                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border py-1.5 text-[0.7rem] font-medium transition-all ${
                                        selected
                                          ? 'border-white/40 bg-white/10 text-white'
                                          : 'border-white/10 bg-[#0D0C18]/50 text-[#A6ABC6] hover:border-white/25'
                                      }`}
                                    >
                                      <span
                                        className={`h-2.5 w-2.5 rounded-full ${accent.swatchClass}`}
                                        aria-hidden="true"
                                      />
                                      {accent.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            <div className="border-t border-white/[0.07] pt-3.5">
                              <div className="flex items-center justify-between text-[0.72rem]">
                                <span className="text-[#8E93B2]">Plataforma alvo</span>
                                <span className="font-medium text-white">Android</span>
                              </div>
                              <div className="mt-2 flex items-center justify-between text-[0.72rem]">
                                <span className="text-[#8E93B2]">Formato de saída</span>
                                <span className="font-mono text-[#B7B2FF]">Arquivo APK</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'web' && (
                          <div className="space-y-3.5">
                            <div className="rounded-xl border border-white/[0.08] bg-[#0D0C18]/75 p-3">
                              <p className="text-[0.68rem] text-[#8E93B2]">Origem do conteúdo</p>
                              <p className="mt-1 truncate font-mono text-[0.76rem] text-[#C4C0FF]">
                                https://{sanitizedSlug}.online
                              </p>
                            </div>
                            <div className="space-y-2.5 px-0.5 pt-1">
                              <div className="flex items-center justify-between text-[0.74rem]">
                                <span className="text-[#A6ABC6]">Adaptação mobile</span>
                                <span className="text-white">Tela dedicada</span>
                              </div>
                              <div className="h-px bg-white/[0.06]" />
                              <div className="flex items-center justify-between text-[0.74rem]">
                                <span className="text-[#A6ABC6]">Navegação</span>
                                <span className="text-white">Experiência app</span>
                              </div>
                              <div className="h-px bg-white/[0.06]" />
                              <div className="flex items-center justify-between text-[0.74rem]">
                                <span className="text-[#A6ABC6]">Painel online</span>
                                <span className="text-white">Gerenciável</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'apk' && (
                          <div className="space-y-4">
                            <div className="rounded-xl border border-[#8A83FF]/25 bg-[#0D0C18]/80 p-3.5">
                              <div className="flex items-center gap-2.5">
                                <Package
                                  className={`h-5 w-5 shrink-0 ${selectedAccent.iconTextClass}`}
                                  aria-hidden="true"
                                />
                                <div className="min-w-0">
                                  <p className="truncate font-mono text-[0.78rem] font-medium text-white">
                                    {apkFilename}
                                  </p>
                                  <p className="text-[0.68rem] text-[#8E93B2]">
                                    Estrutura ilustrativa de saída
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-2 text-[0.73rem]">
                              <div className="flex items-center justify-between text-[#C8C6E8]">
                                <span>01. Dados do projeto</span>
                                <span className="text-[#8A83FF]">Configurado</span>
                              </div>
                              <div className="flex items-center justify-between text-[#C8C6E8]">
                                <span>02. Identidade visual</span>
                                <span className="text-[#8A83FF]">Definida</span>
                              </div>
                              <div className="flex items-center justify-between text-[#C8C6E8]">
                                <span>03. Geração de APK</span>
                                <span className="text-white">Na plataforma</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Bottom screen CTA pointing directly to SaaS */}
                        <div className="mt-5 space-y-2.5">
                          <a
                            href={PLATFORM_LOGIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-[0.78rem] font-semibold text-white transition-opacity hover:opacity-90 ${selectedAccent.buttonClass}`}
                          >
                            <span>Criar na plataforma</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <p className="text-center text-[0.64rem] text-[#757B99]">
                            Prévia ilustrativa da experiência MyAppfree
                          </p>
                        </div>
                      </div>

                      {/* Android bottom gesture bar */}
                      <div className="flex justify-center pb-2">
                        <span
                          aria-hidden="true"
                          className="h-1 w-24 rounded-full bg-white/25"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive segmented tab switcher below device */}
              <div className="mt-7 flex justify-center">
                <div
                  role="tablist"
                  aria-label="Etapas ilustrativas do aplicativo"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#8A83FF]/18 bg-[#141328]/85 p-1 backdrop-blur-md"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'identity'}
                    onClick={() => setActiveTab('identity')}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap transition-colors ${
                      activeTab === 'identity'
                        ? 'bg-[#625CF6] text-white'
                        : 'text-[#A6ABC6] hover:text-white'
                    }`}
                  >
                    <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                    Identidade
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'web'}
                    onClick={() => setActiveTab('web')}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap transition-colors ${
                      activeTab === 'web'
                        ? 'bg-[#625CF6] text-white'
                        : 'text-[#A6ABC6] hover:text-white'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Projeto Web
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'apk'}
                    onClick={() => setActiveTab('apk')}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[0.8rem] font-medium whitespace-nowrap transition-colors ${
                      activeTab === 'apk'
                        ? 'bg-[#625CF6] text-white'
                        : 'text-[#A6ABC6] hover:text-white'
                    }`}
                  >
                    <Package className="h-3.5 w-3.5" aria-hidden="true" />
                    Gerar APK
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
