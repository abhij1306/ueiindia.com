import { execSync } from "node:child_process";

const steps = ["pnpm check", "pnpm test:unit", "pnpm build", "pnpm validate:build"];

for (const step of steps) {
  console.log(`\n--> ${step}`);
  execSync(step, { stdio: "inherit" });
}
console.log("\nAll verification steps passed.");
