// Prints each theme's button colors and its tightest WCAG pair, light and dark; exits 1 if any pair misses AA.
import { contrastChecks, contrastFailures, themes, tokens } from "../src/lib/themes.ts";

for (const th of themes) {
  for (const dark of [false, true]) {
    const t = tokens(th, dark);
    const [label, ratio, min] = [...contrastChecks(th, dark)].sort((a, b) => a[1] / a[2] - b[1] / b[2])[0];
    console.log(`${th.id.padEnd(10)} ${dark ? "dark " : "light"}  button ${t.primary} on ${t.background}, label ${t["primary-foreground"]}  tightest: ${label} ${ratio.toFixed(2)} (min ${min})`);
  }
}
const failures = contrastFailures();
if (failures.length) {
  console.error("\nFAILED:\n" + failures.join("\n"));
  process.exit(1);
}
console.log(`\nOK: ${themes.length} themes x light/dark pass WCAG AA on every checked pair.`);
