// CANDLEWATCH — Full-bleed oil-painting Spot-the-Difference game entry (Node 22, stdlib only).
// Copies static offline files from game/ and screenshots/ to /output (or MAKEFUN_OUTPUT_DIR)
// and emits deterministic dossier.json via vendor/makefun-game.ts.
//
// Serve locally: `node serve.ts` -> http://localhost:8080
// Build dossier: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(rootDir, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(rootDir, 'screenshots'))) {
  cpSync(join(rootDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

const dossierCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossierBytes = buildDossier(outDir, dossierCaps);
  writeFileSync(join(outDir, 'dossier.json'), dossierBytes);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(buildRefusalReport(outDir, 'game', dossierCaps, err));
  process.exitCode = 1;
}

function collectDossierRefusals(dir: string, treeRoot: 'game' | 'app', caps: DossierCaps): string[] {
  const issues: string[] = [];
  const fmt = (v: number): string => v.toLocaleString('en-US');
  const readCap = (k: 'max_files' | 'max_bytes' | 'path_max_bytes'): number | undefined =>
    (caps as unknown as Record<string, number | undefined>)[`${treeRoot}_${k}`];
  const isDir = (p: string): boolean => {
    try {
      return lstatSync(p).isDirectory();
    } catch {
      return false;
    }
  };
  const listDir = (p: string, label: string) => {
    try {
      return readdirSync(p, { withFileTypes: true });
    } catch {
      issues.push(`dossier: ${label} cannot be read`);
      return [];
    }
  };

  const treeDir = join(dir, treeRoot);
  const maxEntries = readCap('max_files') ?? Infinity;
  const maxBytes = readCap('max_bytes') ?? Infinity;
  const maxPathBytes = readCap('path_max_bytes') ?? GAME_PATH_MAX_BYTES;
  if (!isDir(treeDir)) {
    issues.push(`dossier: ${treeRoot}/ is missing or not a directory`);
  } else {
    const files: { path: string; bytes: number }[] = [];
    const dirs: string[] = [];
    const longPaths: string[] = [];
    const countsByTop = new Map<string, number>();
    let totalEntries = 0;
    const queue = [''];
    while (queue.length > 0) {
      const rel = queue.pop()!;
      const curDir = rel === '' ? treeDir : join(treeDir, rel);
      const label = rel === '' ? `${treeRoot}/` : `${treeRoot}/${rel}/`;
      for (const entry of listDir(curDir, label)) {
        const relPath = rel === '' ? entry.name : `${rel}/${entry.name}`;
        const pathBytes = Buffer.byteLength(relPath);
        if (pathBytes > maxPathBytes) {
          longPaths.push(`dossier cap: ${treeRoot}/${relPath} exceeds ${fmt(maxPathBytes)} bytes`);
        }
        totalEntries += 1;
        const top = relPath.split('/')[0]!;
        const st = lstatSync(join(treeDir, relPath));
        if (st.isDirectory()) {
          dirs.push(relPath);
          queue.push(relPath);
        } else if (st.isFile()) {
          files.push({ path: relPath, bytes: st.size });
        } else {
          issues.push(`dossier: ${treeRoot}/${relPath} must be a regular file or directory`);
        }
        if (rel !== '') countsByTop.set(top, (countsByTop.get(top) ?? 0) + 1);
      }
    }
    issues.push(...longPaths.slice(0, 5));
    if (totalEntries > maxEntries) {
      const topDirs = [...countsByTop].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, c]) => `${treeRoot}/${k}/ (${fmt(c)})`);
      issues.push(`dossier cap: ${treeRoot}/ has ${fmt(totalEntries)} entries (max ${fmt(maxEntries)}): ${topDirs.join(', ')}`);
    }
    const byteSum = files.reduce((acc, f) => acc + f.bytes, 0);
    if (byteSum > maxBytes) {
      const heaviest = [...files].sort((a, b) => b.bytes - a.bytes).slice(0, 3).map((f) => `${treeRoot}/${f.path} (${fmt(f.bytes)} B)`);
      issues.push(`dossier cap: ${treeRoot}/ total ${fmt(byteSum)} bytes (max ${fmt(maxBytes)}): ${heaviest.join(', ')}`);
    }
    const index = files.find((f) => f.path === 'index.html');
    if (dirs.includes('index.html')) issues.push(`dossier: ${treeRoot}/index.html must be a file`);
    else if (!index) issues.push(`dossier: ${treeRoot}/index.html is missing`);
    else if (index.bytes > INDEX_HTML_MAX_BYTES) issues.push(`dossier cap: ${treeRoot}/index.html exceeds ${fmt(INDEX_HTML_MAX_BYTES)} bytes`);
  }

  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDir(shotsDir)) {
    issues.push('dossier: screenshots/ is missing');
  } else {
    const names = listDir(shotsDir, 'screenshots/')
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (names.length === 0) issues.push('dossier: screenshots/ has no images');
    if (names.length > maxShots) issues.push(`dossier cap: screenshots/ has ${fmt(names.length)} files (max ${fmt(maxShots)})`);
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of names) {
      const fullPath = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
        issues.push(`dossier: screenshots/${name} has an invalid filename`);
      }
      if (lstatSync(fullPath).size > maxShotBytes) {
        issues.push(`dossier cap: screenshots/${name} exceeds ${fmt(maxShotBytes)} bytes`);
      }
      const head = Buffer.alloc(8);
      const fd = openSync(fullPath, 'r');
      try {
        readSync(fd, head, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      if (!head.equals(pngSig) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        issues.push(`dossier: screenshots/${name} is not a valid PNG or JPEG`);
      }
    }
  }
  return issues;
}

function buildRefusalReport(dir: string, treeRoot: 'game' | 'app', caps: DossierCaps, err: Error): string {
  let found: string[] = [];
  try {
    found = collectDossierRefusals(dir, treeRoot, caps);
  } catch {
    // Ignore secondary filesystem traversal errors.
  }
  if (found.length === 0) return `main.ts: dossier refused: ${err.message}`;
  return [`main.ts: dossier refused (${found.length} issues):`, ...found.map((l) => `  ${l}`), `(${err.message})`].join('\n');
}
