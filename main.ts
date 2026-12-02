// agent-builds-game-2-entry
//
// Entrypoint for the make.fun bundle. Its only job is to copy the two
// deliverables of this entry — POST.json and video.mp4 — out of the repo
// root and into the output directory the harness points at.
//
// It does nothing else: no network, no deletes, no writes anywhere else.
// Every run copies the same bytes, so repeated runs are byte-identical.

import { chmodSync, copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Resolve the repo from the program's own location, not the working
// directory: the grader runs `node /bot/main.ts` with cwd `/`, so
// process.cwd() never points at the repo. MAKEFUN_BOT_DIR overrides
// when the harness sets it.
const REPO_DIR =
  process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));

const FILES: ReadonlyArray<string> = ["POST.json", "video.mp4"];

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  for (const name of FILES) {
    const source = join(REPO_DIR, name);
    if (!existsSync(source)) {
      throw new Error(`missing deliverable in repo root: ${name}`);
    }
    const target = join(OUTPUT_DIR, name);
    copyFileSync(source, target);
    // The grader requires output files readable by any user.
    chmodSync(target, 0o644);
    // Guard against a truncated copy: the sizes must match exactly.
    const copiedBytes = statSync(target).size;
    if (statSync(source).size !== copiedBytes) {
      throw new Error(`size mismatch after copying ${name}`);
    }
    console.log(`  ${name} (${copiedBytes} bytes)`);
  }

  console.log(`copied ${FILES.join(", ")} -> ${OUTPUT_DIR}`);
}

main();
