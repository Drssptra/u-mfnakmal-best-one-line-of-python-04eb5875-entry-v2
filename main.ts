// Shaded Inequality — one line of Python that draws a shaded heart.
// The implicit heart curve (x^2 + (y - |x|^(2/3))^2 < 1, scaled) is sampled
// on a character grid; depth inside the curve picks a glyph from " .:*♥",
// so the heart shades from its rim to a solid core. No imports, no state.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "print('\\n'.join(''.join(' .:*♥'[max(0,min(4,int(5*(1-((x/16)**2+(y/8-abs(x/16)**(2/3))**2)))))] for x in range(-23,24)) for y in range(12,-9,-1)))";

// Write the one-liner to entry.txt in the output directory so the judge can run it, and echo it to stdout too.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // The output directory already exists in the grading sandbox.
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
