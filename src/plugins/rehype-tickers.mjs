// Turns $NVDA (a dollar sign followed by a capital-letter symbol) into a small linked chip:
// a round badge (the company logo, falling back to the first letter) plus the symbol, linking to its TradingView page in a new tab.
// Prices like "$5" are left alone because a symbol must start with a letter.
import { visit, SKIP } from 'unist-util-visit';

const SKIP_TAGS = new Set(['a', 'code', 'pre', 'script', 'style']);
const TICKER = /(?<![\w$])\$([A-Z][A-Z0-9]{0,5}(?:[.-][A-Z0-9]{1,2})?)(?![\w$])/g;

const chip = (sym) => ({
  type: 'element', tagName: 'a',
  properties: {
    className: ['ticker'],
    href: `https://www.tradingview.com/symbols/${encodeURIComponent(sym.replace('.', '-'))}/`,
    target: '_blank', rel: ['noopener', 'noreferrer'],
    title: `${sym} on TradingView`,
  },
  children: [
    { type: 'element', tagName: 'span', properties: { className: ['ticker-icon'], ariaHidden: 'true' }, children: [
      { type: 'text', value: sym[0] },
      // Company logo laid over the letter. If the logo service has none (404) or is unreachable, the image removes itself and the letter shows.
      { type: 'element', tagName: 'img', properties: {
        src: `https://financialmodelingprep.com/image-stock/${encodeURIComponent(sym.replace('.', '-'))}.png`,
        alt: '', loading: 'lazy', decoding: 'async', referrerPolicy: 'no-referrer', onError: 'this.remove()',
      }, children: [] },
    ] },
    { type: 'text', value: sym },
  ],
});

export default function rehypeTickers() {
  return (tree) => {
    visit(tree, (node, index, parent) => {
      if (node.type === 'element' && SKIP_TAGS.has(node.tagName)) return SKIP;
      if (node.type !== 'text' || !parent || index == null) return;
      const parts = []; let last = 0, m;
      TICKER.lastIndex = 0;
      while ((m = TICKER.exec(node.value))) {
        if (m.index > last) parts.push({ type: 'text', value: node.value.slice(last, m.index) });
        parts.push(chip(m[1]));
        last = m.index + m[0].length;
      }
      if (!parts.length) return;
      if (last < node.value.length) parts.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(index, 1, ...parts);
      return index + parts.length;
    });
  };
}
