import { getIconData, iconToSVG, replaceIDs } from '@iconify/utils';
import type { IconifyJSON } from '@iconify/types';
import bootstrapIcons from '@iconify-json/bi/icons.json';
import deviconPlain from '@iconify-json/devicon-plain/icons.json';
import devicon from '@iconify-json/devicon/icons.json';

export type IconCollection = 'bi' | 'devicon' | 'devicon-plain';

export type IconName = `${IconCollection}:${string}`;

export interface ResolvedIcon {
  viewBox: string;
  body: string;
}

const MAX_BODY_LENGTH = 16_000;

const collections: Record<IconCollection, IconifyJSON> = {
  bi: bootstrapIcons as IconifyJSON,
  devicon: devicon as IconifyJSON,
  'devicon-plain': deviconPlain as IconifyJSON,
};

export function resolveIcon(name: IconName, monochrome = false): ResolvedIcon {
  const [prefix, iconName = ''] = name.split(':') as [IconCollection, string];
  const data = getIconData(collections[prefix], iconName);
  if (!data) {
    throw new Error(`Ícone não encontrado: ${name}`);
  }

  const svg = iconToSVG(data, { height: '1em' });
  if (/\sstyle\s*=/.test(svg.body)) {
    throw new Error(`Ícone com estilo inline é incompatível com a CSP: ${name}`);
  }
  if (svg.body.length > MAX_BODY_LENGTH) {
    throw new Error(
      `Ícone muito pesado (${svg.body.length} caracteres): ${name}. Use a variante devicon-plain.`,
    );
  }

  const body = monochrome
    ? svg.body.replace(/fill="#[0-9a-f]{3,8}"/gi, 'fill="currentColor"')
    : svg.body;
  return { viewBox: svg.attributes.viewBox, body: replaceIDs(body) };
}
