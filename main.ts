// Deny Everything: The Golden Retriever Sofa Cushion Contest
// Editorial cartoon: a golden retriever sits proudly in exploded cushion
// fluff, one paw raised in calm denial — "It exploded on its own."
// The picture ships in this repo as entry.png (1024x1024); this program
// copies it to /output/entry.png and verifies its SHA-256.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const data = readFileSync(src);
const sha = createHash("sha256").update(data).digest("hex");
const EXPECTED = "03658a554034342c29895d9151dfe427318000a8dccd8e81fc145ddb4028c880";
if (sha !== EXPECTED) throw new Error(`entry.png hash mismatch: ${sha}`);
if (data.length > 1048576) throw new Error("entry.png over 1 MiB gate");
console.log(`entry.png ${data.length} bytes sha256=${sha} verified`);
mkdirSync("/output", { recursive: true });
copyFileSync(src, "/output/entry.png");
console.log("wrote /output/entry.png");
