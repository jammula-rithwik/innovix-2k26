import { cpSync, existsSync, readdirSync } from "node:fs";
import { basename, dirname, join, relative, sep } from "node:path";

/**
 * Next.js static export on Windows writes route-group RSC payloads into a
 * nested folder (e.g. events/__next.!xyz/events/__PAGE__.txt), while the client
 * prefetches them using dotted filenames
 * (events/__next.!xyz.events.__PAGE__.txt). Mirror those payloads to the
 * dotted paths so prefetch requests return 200 on static hosts.
 */
const outDir = join(process.cwd(), "out");
if (!existsSync(outDir)) process.exit(0);

const dirs = [];
const files = [];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      dirs.push(full);
      walk(full);
    } else {
      files.push(full);
    }
  }
}
walk(outDir);

let copied = 0;
for (const dir of dirs) {
  const name = basename(dir);
  if (!name.startsWith("__next.!")) continue;

  const parent = dirname(dir);
  for (const file of files) {
    if (!file.startsWith(`${dir}${sep}`)) continue;
    const inner = relative(dir, file).split(sep).join(".");
    const target = join(parent, `${name}.${inner}`);
    cpSync(file, target);
    copied += 1;
  }
}

console.log(`fix-next-export-paths: mirrored ${copied} RSC payload file(s)`);
