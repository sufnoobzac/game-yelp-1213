import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "1 star. He told his wolf one word, sit, by the furnace. A city grew over the mineshaft. I am still sitting. The bark in the walls is mine.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
