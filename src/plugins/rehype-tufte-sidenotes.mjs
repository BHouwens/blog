import { visit } from 'unist-util-visit';

function isElement(node, tagName) {
  return node && node.type === 'element' && (!tagName || node.tagName === tagName);
}

function hasProp(node, propName) {
  return Boolean(node?.properties && Object.prototype.hasOwnProperty.call(node.properties, propName));
}

function cloneNode(node) {
  return JSON.parse(JSON.stringify(node));
}

function stripBackrefs(nodes) {
  const out = [];
  for (const raw of nodes || []) {
    const node = cloneNode(raw);
    if (isElement(node, 'a') && (hasProp(node, 'dataFootnoteBackref') || hasProp(node, 'data-footnote-backref'))) {
      continue;
    }
    if (node.children) {
      node.children = stripBackrefs(node.children);
    }
    out.push(node);
  }
  // Trim trailing whitespace-only text left before removed backref
  while (out.length > 0 && out[out.length - 1].type === 'text' && out[out.length - 1].value.trim() === '') {
    out.pop();
  }
  if (out.length > 0 && out[out.length - 1].type === 'text') {
    out[out.length - 1].value = out[out.length - 1].value.replace(/\s+$/, '');
  }
  return out;
}

function extractInlineNoteContent(liNode) {
  const children = (liNode.children || []).filter(
    (c) => !(c.type === 'text' && c.value.trim() === '')
  );

  const flattened = [];
  let paragraphCount = 0;

  for (const child of children) {
    if (isElement(child, 'p')) {
      const cleaned = stripBackrefs(child.children);
      if (cleaned.length === 0) continue;
      if (paragraphCount > 0) {
        flattened.push({ type: 'element', tagName: 'br', properties: {}, children: [] });
        flattened.push({ type: 'element', tagName: 'br', properties: {}, children: [] });
      }
      flattened.push(...cleaned);
      paragraphCount += 1;
    } else {
      const cleaned = stripBackrefs([child]);
      flattened.push(...cleaned);
    }
  }

  return flattened;
}

/**
 * Rehype plugin that converts standard Markdown/GFM footnotes (`[^1]`, `[^note]`)
 * into responsive Edward Tufte-style sidenotes with zero JavaScript required.
 *
 * Conventions:
 * - Standard footnotes (`[^1]`, `[^tax]`, etc.) become numbered Tufte sidenotes.
 * - Footnotes whose label starts with `mn-` or `margin-` (e.g. `[^mn-aside]`)
 *   become unnumbered Tufte margin notes (marked with `⊕` on mobile).
 */
export default function rehypeTufteSidenotes() {
  return (tree) => {
    const definitions = new Map();
    const footnoteSections = [];

    // 1. Collect all GFM footnote definitions from <section data-footnotes>
    visit(tree, 'element', (node, _index, parent) => {
      const isFootnoteSection =
        node.tagName === 'section' &&
        (hasProp(node, 'dataFootnotes') ||
          hasProp(node, 'data-footnotes') ||
          (Array.isArray(node.properties?.className) && node.properties.className.includes('footnotes')));

      if (!isFootnoteSection) return;

      footnoteSections.push({ node, parent });

      visit(node, 'element', (li) => {
        if (li.tagName !== 'li' || !li.properties?.id) return;
        const id = String(li.properties.id);
        const content = extractInlineNoteContent(li);
        if (content.length > 0) {
          definitions.set(id, content);
        }
      });
    });

    if (definitions.size === 0) return;

    // 2. Replace inline <sup><a data-footnote-ref href="#..."></sup> with Tufte sidenote markup
    let sidenoteCounter = 0;
    let totalNotes = 0;
    const usedIds = new Set();

    visit(tree, 'element', (node, index, parent) => {
      if (!parent || typeof index !== 'number' || node.tagName !== 'sup') return;

      const refLink = (node.children || []).find(
        (child) =>
          isElement(child, 'a') &&
          (hasProp(child, 'dataFootnoteRef') || hasProp(child, 'data-footnote-ref')) &&
          typeof child.properties?.href === 'string' &&
          child.properties.href.startsWith('#')
      );

      if (!refLink) return;

      const targetId = refLink.properties.href.slice(1);
      const noteContent = definitions.get(targetId);
      if (!noteContent) return;

      usedIds.add(targetId);
      totalNotes += 1;

      const normalizedId = targetId.replace(/^user-content-fn-/, '').toLowerCase();
      const isMarginNote = normalizedId.startsWith('mn-') || normalizedId.startsWith('margin-');
      const inputId = `sn-${totalNotes}-${normalizedId.replace(/[^a-z0-9_-]/g, '')}`;

      let labelNode;
      let noteNode;

      if (isMarginNote) {
        labelNode = {
          type: 'element',
          tagName: 'label',
          properties: {
            htmlFor: inputId,
            className: ['margin-toggle', 'marginnote-trigger'],
            title: 'Toggle margin note',
          },
          children: [{ type: 'text', value: '⊕' }],
        };

        noteNode = {
          type: 'element',
          tagName: 'span',
          properties: {
            className: ['marginnote'],
            role: 'note',
            id: `note-${inputId}`,
          },
          children: cloneNode(noteContent),
        };
      } else {
        sidenoteCounter += 1;
        const numStr = String(sidenoteCounter);

        labelNode = {
          type: 'element',
          tagName: 'label',
          properties: {
            htmlFor: inputId,
            className: ['margin-toggle', 'sidenote-number'],
            'data-note-num': numStr,
            title: `Footnote ${numStr}`,
          },
          children: [{ type: 'text', value: numStr }],
        };

        noteNode = {
          type: 'element',
          tagName: 'span',
          properties: {
            className: ['sidenote'],
            role: 'note',
            id: `note-${inputId}`,
          },
          children: [
            {
              type: 'element',
              tagName: 'span',
              properties: {
                className: ['sidenote-marker'],
                ariaHidden: 'true',
              },
              children: [{ type: 'text', value: `${numStr}. ` }],
            },
            ...cloneNode(noteContent),
          ],
        };
      }

      const checkboxNode = {
        type: 'element',
        tagName: 'input',
        properties: {
          type: 'checkbox',
          id: inputId,
          className: ['margin-toggle'],
          ariaLabel: isMarginNote ? 'Toggle margin note' : `Toggle sidenote ${sidenoteCounter}`,
        },
        children: [],
      };

      const wrapper = {
        type: 'element',
        tagName: 'span',
        properties: {
          className: ['tufte-note-wrap'],
        },
        children: [labelNode, checkboxNode, noteNode],
      };

      parent.children.splice(index, 1, wrapper);
    });

    // 3. Remove bottom footnote section once all footnotes have been promoted to sidenotes
    if (usedIds.size === definitions.size) {
      for (const { node, parent } of footnoteSections) {
        if (!parent || !Array.isArray(parent.children)) continue;
        const idx = parent.children.indexOf(node);
        if (idx !== -1) {
          parent.children.splice(idx, 1);
        }
      }
    }
  };
}
