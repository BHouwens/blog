import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const cache = new Map();

/** Read a file from `public/` once per build and return a base64 data URI. */
export function publicDataUri(relPath, mimeType) {
  const key = `${mimeType}:${relPath}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const fullPath = resolve(process.cwd(), 'public', relPath.replace(/^\/+/, ''));
  const uri = `data:${mimeType};base64,${readFileSync(fullPath).toString('base64')}`;
  cache.set(key, uri);
  return uri;
}
