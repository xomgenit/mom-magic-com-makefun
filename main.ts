import { mkdirSync, writeFileSync } from "node:fs";

// One line only: the sentence said at every age, in her own language.
// Specifics carry it — rice in the magic com, one piece of chicken
// reserved for father, and the fridge opened three times.
const opening = "Sudah makan belum? Nasi di magic com,";
const reservation = "ayamnya sisakan sepotong buat bapakmu —";
const verdict = "dia kerja, kamu cuma buka kulkas tiga kali.";
const line = `${opening} ${reservation} ${verdict}`;

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry length ${line.length} outside one-line 1..200 gate`);
}
if (line.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
