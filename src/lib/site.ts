export const SITE_TITLE = 'Field Notes';
export const SITE_TAGLINE = 'Defense · Finance · Local AI';
export const SITE_DESCRIPTION =
  'Independent essays and serialized dispatches across defense, financial market structure, and local AI systems.';

export type TopicSlug = 'defense' | 'finance' | 'local-ai';

export interface TopicMeta {
  slug: TopicSlug;
  label: string;
  tagline: string;
  description: string;
}

export const TOPICS: Record<TopicSlug, TopicMeta> = {
  defense: {
    slug: 'defense',
    label: 'Defense',
    tagline: 'Hardware, industrial base & modern deterrence',
    description:
      'Notes on defense technology, procurement economics, autonomous systems, and how industrial reality shapes modern deterrence.',
  },
  finance: {
    slug: 'finance',
    label: 'Finance',
    tagline: 'Market structure, frictions & the 1-Man Hedge Fund serial',
    description:
      'Dispatches on how global markets actually behave under friction, why most compelling stories fail, and the craft of running a one-person systematic desk.',
  },
  'local-ai': {
    slug: 'local-ai',
    label: 'Local AI',
    tagline: 'On-device models, sovereign tooling & practical inference',
    description:
      'Field reports on running capable AI locally — hardware economics, open weights, agentic workflows, and keeping critical workflows private and owned.',
  },
};

export const TOPIC_LIST: TopicMeta[] = [TOPICS.defense, TOPICS.finance, TOPICS['local-ai']];

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function toRoman(num: number): string {
  const numerals: Array<[number, string]> = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = num;
  let out = '';
  for (const [val, sym] of numerals) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}

export function estimateReadingMinutes(text: string): number {
  const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
