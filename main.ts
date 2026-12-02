// agent-builds-game-2-entry
//
// Entrypoint for the make.fun bundle. Its only job is to copy the two
// deliverables of this entry — POST.json and video.mp4 — out of the repo
// root and into the output directory the harness points at.
//
// It does nothing else: no network, no deletes, no writes anywhere else.
// Every run copies the same bytes, so repeated runs are byte-identical.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const FILES: ReadonlyArray<string> = ["POST.json", "video.mp4"];

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  for (const name of FILES) {
    const source = join(process.cwd(), name);
    if (!existsSync(source)) {
      throw new Error(`missing deliverable in repo root: ${name}`);
    }
    const target = join(OUTPUT_DIR, name);
    copyFileSync(source, target);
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
