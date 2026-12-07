/**
 * Configuração centralizada dos anúncios Adsterra (MyAppfree).
 *
 * Como editar ou desativar qualquer anúncio:
 * - Para desligar temporariamente, altere `enabled: false` no bloco desejado.
 * - Para trocar o link/código, atualize `scriptUrl` e `key` (ou `url` no Smartlink).
 * - Se usar um novo domínio oficial do Adsterra no futuro, adicione o hostname em `ALLOWED_AD_HOSTS`.
 */

export const ALLOWED_AD_HOSTS: readonly string[] = [
  'bellnewyork.org',
  'accountut.com',
];

export type BannerSizeKey =
  | '728x90'
  | '320x50'
  | '468x60'
  | '160x600'
  | '160x300'
  | '300x250';

export interface GlobalAdScriptConfig {
  id: string;
  unitId: string;
  name: string;
  enabled: boolean;
  scriptUrl: string;
}

export interface IframeBannerConfig {
  id: string;
  unitId: string;
  name: string;
  enabled: boolean;
  key: string;
  size: BannerSizeKey;
  width: number;
  height: number;
  scriptUrl: string;
}

export interface NativeBannerConfig {
  id: string;
  unitId: string;
  name: string;
  enabled: boolean;
  containerId: string;
  scriptUrl: string;
}

export interface SmartlinkConfig {
  id: string;
  unitId: string;
  name: string;
  enabled: boolean;
  url: string;
  title: string;
  description: string;
  ctaLabel: string;
}

const HEX_KEY_PATTERN = /^[a-f0-9]{32}$/i;
const NATIVE_CONTAINER_PATTERN = /^container-[a-f0-9]{32}$/i;

export function isAllowedAdUrl(
  rawUrl: string,
  requireAllowlist = true
): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return false;
    if (!requireAllowlist) return true;
    return ALLOWED_AD_HOSTS.some(
      (host) =>
        parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
    );
  } catch {
    return false;
  }
}

export function isValidBannerKey(key: string): boolean {
  return HEX_KEY_PATTERN.test(key.trim());
}

export function isValidNativeContainerId(containerId: string): boolean {
  return NATIVE_CONTAINER_PATTERN.test(containerId.trim());
}

export const ADS_CONFIG: {
  globalScripts: {
    socialBar: GlobalAdScriptConfig;
    popunder: GlobalAdScriptConfig;
  };
  banners: {
    leaderboard728x90: IframeBannerConfig;
    mobile320x50: IframeBannerConfig;
    banner468x60: IframeBannerConfig;
    skyscraper160x600: IframeBannerConfig;
    vertical160x300: IframeBannerConfig;
    rectangle300x250: IframeBannerConfig;
  };
  nativeBanner: NativeBannerConfig;
  smartlink: SmartlinkConfig;
} = {
  globalScripts: {
    // Desativados para manter os anúncios apenas dentro das seções da página,
    // sem sobrepor a interface nem abrir abas ao clicar nos menus.
    // Caso queira reativar no futuro, basta mudar `enabled` para `true`.
    socialBar: {
      id: 'socialbar-1',
      unitId: '32681865',
      name: 'SocialBar_1',
      enabled: false,
      scriptUrl: 'https://bellnewyork.org/14/afc34e9e278072db36180fc8ba19de95',
    },
    popunder: {
      id: 'popunder-1',
      unitId: '32681867',
      name: 'Popunder_1',
      enabled: false,
      scriptUrl: 'https://accountut.com/1/42443b98ec80ee88cf5fd8c7664fafe9',
    },
  },
  banners: {
    leaderboard728x90: {
      id: 'banner-728x90-1',
      unitId: '32681872',
      name: '728x90_1',
      enabled: true,
      key: '89b9499d46babb8533bd3f31fc85856a',
      size: '728x90',
      width: 728,
      height: 90,
      scriptUrl: 'https://bellnewyork.org/22/89b9499d46babb8533bd3f31fc85856a',
    },
    mobile320x50: {
      id: 'banner-320x50-1',
      unitId: '32681871',
      name: '320x50_1',
      enabled: true,
      key: '9bbf7871b8a6eaccb5f10d39cbc1bca4',
      size: '320x50',
      width: 320,
      height: 50,
      scriptUrl: 'https://bellnewyork.org/22/9bbf7871b8a6eaccb5f10d39cbc1bca4',
    },
    banner468x60: {
      id: 'banner-468x60-1',
      unitId: '32681869',
      name: '468x60_1',
      enabled: true,
      key: '5e36a79f6524df85731bc5719d618273',
      size: '468x60',
      width: 468,
      height: 60,
      scriptUrl: 'https://bellnewyork.org/22/5e36a79f6524df85731bc5719d618273',
    },
    skyscraper160x600: {
      id: 'banner-160x600-1',
      unitId: '32681873',
      name: '160x600_1',
      enabled: true,
      key: '96df1a16a5ed2fad329d60f14b37f348',
      size: '160x600',
      width: 160,
      height: 600,
      scriptUrl: 'https://bellnewyork.org/22/96df1a16a5ed2fad329d60f14b37f348',
    },
    vertical160x300: {
      id: 'banner-160x300-1',
      unitId: '32681870',
      name: '160x300_1',
      enabled: true,
      key: 'bfcb816c5d81aa6f53948660ca3db5fc',
      size: '160x300',
      width: 160,
      height: 300,
      scriptUrl: 'https://bellnewyork.org/22/bfcb816c5d81aa6f53948660ca3db5fc',
    },
    rectangle300x250: {
      id: 'banner-300x250-1',
      unitId: '32681874',
      name: '300x250_1',
      enabled: true,
      key: 'cb6da10b3717299f1494a5e07a0f383a',
      size: '300x250',
      width: 300,
      height: 250,
      scriptUrl: 'https://bellnewyork.org/22/cb6da10b3717299f1494a5e07a0f383a',
    },
  },
  nativeBanner: {
    id: 'native-1',
    unitId: '32681868',
    name: 'NativeBanner_1',
    enabled: true,
    containerId: 'container-dd53678f58ecdb38b1dedaddd0d61e14',
    scriptUrl: 'https://bellnewyork.org/21/dd53678f58ecdb38b1dedaddd0d61e14',
  },
  // Aguardando URL oficial do Smartlink_1 (ID 32681866).
  // Assim que preencher `url` e alterar `enabled: true`, o bloco patrocinado será exibido automaticamente.
  smartlink: {
    id: 'smartlink-1',
    unitId: '32681866',
    name: 'Smartlink_1',
    enabled: false,
    url: '',
    title: 'Conteúdo e ofertas de parceiros',
    description:
      'Explore ferramentas e recomendações selecionadas pelos nossos parceiros de publicidade.',
    ctaLabel: 'Conferir oferta',
  },
};
