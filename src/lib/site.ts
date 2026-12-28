export const SITE_TITLE = 'Houwens';
export const SITE_TAGLINE = 'Defense, Finance & Local AI';
export const SITE_DESCRIPTION =
  'Personal essays and notes on defense, financial market structure, and local AI.';

/** Flip to true to link the Talks & Publications page from the header and footer.
 *  While false the page still builds at /talks/ but is unlinked and marked noindex. */
export const SHOW_TALKS = false;

export type TopicSlug = 'defense' | 'finance' | 'local-ai';

export interface EngravingMeta {
  file: string;
  title: string;
  caption: string;
  ratio: string;
}

export interface TopicMeta {
  slug: TopicSlug;
  label: string;
  tagline: string;
  description: string;
  engraving: EngravingMeta;
}

export const DEFAULT_ENGRAVING: EngravingMeta = {
  file: 'engravings/printer-1568.webp',
  title: 'Der Buchdrucker (The Printer, 1568)',
  caption: 'Der Buchdrucker · Jost Amman, 1568',
  ratio: '560 / 658',
};

export const TOPICS: Record<TopicSlug, TopicMeta> = {
  defense: {
    slug: 'defense',
    label: 'Defense',
    tagline: 'Hardware, industrial base & modern deterrence',
    description:
      'Notes on defense technology, procurement economics, autonomous systems, and how industrial reality shapes modern deterrence.',
    engraving: {
      file: 'engravings/ordnance-1568.webp',
      title: 'Der Zeugmeister (Master of Ordnance, 1568)',
      caption: 'Der Zeugmeister · Jost Amman, 1568',
      ratio: '560 / 742',
    },
  },
  finance: {
    slug: 'finance',
    label: 'Finance',
    tagline: 'Market structure, frictions & the 1-Man Hedge Fund serial',
    description:
      'Dispatches on how global markets actually behave under friction, why most compelling stories fail, and the craft of running a one-person systematic desk.',
    engraving: {
      file: 'engravings/mintmaster-1568.webp',
      title: 'Der Münzmeister (The Mintmaster, 1568)',
      caption: 'Der Münzmeister · Jost Amman, 1568',
      ratio: '449 / 592',
    },
  },
  'local-ai': {
    slug: 'local-ai',
    label: 'Local AI',
    tagline: 'On-device models, sovereign tooling & practical inference',
    description:
      'Field reports on running capable AI locally — hardware economics, open weights, agentic workflows, and keeping critical workflows private and owned.',
    engraving: {
      file: 'engravings/clockmaker-1568.webp',
      title: 'Der Uhrmacher (The Clockmaker, 1568)',
      caption: 'Der Uhrmacher · Jost Amman, 1568',
      ratio: '444 / 599',
    },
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
