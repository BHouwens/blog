// Turns three things in post bodies into richer HTML:
//   [[youtube:URL-or-ID]]  alone on a line  → responsive YouTube player (privacy-enhanced domain)
//   [[tweet:URL]]          alone on a line  → Twitter/X embed (loads Twitter's widgets.js)
//   ![alt](/images/x.png "optional caption") alone on a line → <figure> with caption
import { visit } from 'unist-util-visit';

const h = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const t = (value) => ({ type: 'text', value });
const textOf = (n) => n.type === 'text' ? n.value : (n.children || []).map(textOf).join('');

const BASE = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const withBase = (src) => (typeof src === 'string' && src.startsWith('/') && !src.startsWith('//')) ? BASE + src : src;

function youtubeId(s) {
  s = s.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  try {
    const u = new URL(s);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('/')[0];
    if (/(^|\.)youtube(-nocookie)?\.com$/.test(u.hostname)) {
      return u.searchParams.get('v') || (u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/) || [])[1];
    }
  } catch {}
  return null;
}

function tweetUrl(s) {
  try {
    const u = new URL(s.trim());
    if (!/^(www\.|mobile\.)?(twitter|x)\.com$/.test(u.hostname) || !/\/status\/\d+/.test(u.pathname)) return null;
    return `https://twitter.com${u.pathname}`;   // widgets.js recognises twitter.com URLs on every version
  } catch { return null; }
}

const problem = (msg) => h('p', { className: ['embed-error'] }, [t(msg)]);

export default function rehypeEmbeds() {
  return (tree) => {
    let tweetScript = false;
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'p' || !parent || index == null) return;
      const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
      let replacement = null;

      // Standalone image → figure
      if (kids.length === 1 && kids[0].tagName === 'img') {
        const img = kids[0];
        const caption = img.properties.title;
        const { title, ...rest } = img.properties;
        replacement = h('figure', { className: ['post-figure'] }, [
          h('img', { ...rest, src: withBase(rest.src), loading: 'lazy', decoding: 'async' }),
          ...(caption ? [h('figcaption', {}, [t(String(caption))])] : []),
        ]);
      } else {
        const m = textOf(node).trim().match(/^\[\[(youtube|tweet):\s*([^\]]+?)\s*\]\]$/);
        if (m && kids.every((c) => c.type === 'text' || c.tagName === 'a')) {
          if (m[1] === 'youtube') {
            const id = youtubeId(m[2]);
            replacement = !id ? problem(`Could not read a YouTube video from “${m[2]}”.`) :
              h('div', { className: ['embed-video'] }, [h('iframe', {
                src: `https://www.youtube-nocookie.com/embed/${id}`, title: 'YouTube video',
                loading: 'lazy', allowfullscreen: true,
                allow: 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen',
                referrerpolicy: 'strict-origin-when-cross-origin',
              })]);
          } else {
            const url = tweetUrl(m[2]);
            if (!url) replacement = problem(`Could not read a tweet link from “${m[2]}”.`);
            else {
              replacement = h('div', { className: ['embed-tweet'] }, [
                h('blockquote', { className: ['twitter-tweet'], dataDnt: 'true' }, [
                  h('a', { href: url }, [t(url)]),
                ]),
              ]);
              if (!tweetScript) {
                tweetScript = true;
                replacement.children.push(h('script', { async: true, src: 'https://platform.twitter.com/widgets.js', charset: 'utf-8' }));
              }
            }
          }
        }
      }
      if (replacement) parent.children[index] = replacement;
    });
  };
}
