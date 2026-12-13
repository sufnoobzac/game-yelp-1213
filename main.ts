import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "Unopened, one star. A rat killed him. Twenty-nine of me watched from his belt.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
