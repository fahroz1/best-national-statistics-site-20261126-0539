// Nusantara Stats — hand-in program (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser
// opens at app/index.html, with no build step and no network request. This
// program copies app/ and screenshots/ into the hand-in directory and writes
// dossier.json there with the vendored make.fun library, exactly as the
// scorer rebuilds it. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Paths resolve from this script's own directory (fileURLToPath +
// import.meta.url), never from the working directory. The hand-in directory
// itself is never removed — only its previous contents are cleared, so a
// second run starts clean without deleting /output.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const handInDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function clearDirectoryContents(dir) {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

clearDirectoryContents(handInDir);

// Copy the site and its screenshots into the hand-in directory.
cpSync(join(repoRoot, 'app'), join(handInDir, 'app'), { recursive: true });
mkdirSync(join(handInDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(handInDir, 'screenshots'), { recursive: true });
}

// Build the dossier with the vendored library, unchanged. The caps mirror
// the scorer's own limits: at most 4 screenshots of 256 KiB each, at most
// 993 files and 16 MiB under app/, and the dossier text capped at 160 KiB.
writeFileSync(
  join(handInDir, 'dossier.json'),
  buildDossier(handInDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(`Nusantara Stats handed in to ${handInDir}`);
