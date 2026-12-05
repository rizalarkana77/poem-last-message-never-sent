import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const POEM = `Drafts (1)

It lives in the folder with the other almosts:
"Hey. I drove past your street today.
The mango tree is gone."

I typed it at 2:14, when the ceiling fan
was counting rotations instead of sheep,
and the cursor blinked like a held breath.

Three sentences. I owed you more than three.
But the tree was the truest thing I had —
proof I still pass that way, proof I still look up
expecting leaves where there is only sky now.

Send would have made it a message.
Unsent, it stays a place I visit.
Some nights I open it just to watch
the words sit there, unarrived,
still warm from my hands.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = POEM + "\n";
if ([...text].length > 1000) throw new Error("poem exceeds the 1000-char gate");
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
