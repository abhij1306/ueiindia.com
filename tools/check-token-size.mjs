/**
 * Limit authored source files to the token budget in tools/token-size-policy.json
 * (tokens = bytes / 4). `--staged` judges the index (pre-commit); `--base <rev>`
 * judges files changed since <rev> (CI).
 */
import { execFileSync } from "node:child_process";
import path from "node:path";

const POLICY_PATH = "tools/token-size-policy.json";

const SPLIT_INSTRUCTIONS = [
  "Find the seams: functions and types that change together, a class and its collaborators, a route group, a component and its subcomponents and hooks.",
  "Move each group into a sibling module in the same folder, named for what it holds.",
  "Update every importer to the new path. No barrel files, re-export shims or aliases.",
  "Move code unchanged: no renames of exported symbols and no behaviour change.",
  "Do not shrink the file by deleting comments or compressing code, and do not add it to the ignore list.",
  "Keep the split in its own commit when possible.",
];

const git = (args, input) =>
  execFileSync("git", args, { encoding: "utf8", input, maxBuffer: 64 * 1024 * 1024 });

function globRegex(glob) {
  const source = glob
    .split(/(\*\*\/|\*\*|\*)/u)
    .map((part) => {
      if (part === "**/") return "(?:.*/)?";
      if (part === "**") return ".*";
      if (part === "*") return "[^/]*";
      return part.replaceAll(/[.+?^${}()|[\]\\]/gu, String.raw`\$&`);
    })
    .join("");
  return new RegExp(`^${source}$`, "u");
}

function main(args) {
  const staged = args.includes("--staged");
  const base = args[args.indexOf("--base") + 1];
  if (!staged && !args.includes("--base")) throw new Error("pass --staged or --base <revision>");
  const prefix = staged ? ":" : "HEAD:";
  const changed = git(
    staged
      ? ["diff", "--cached", "--name-only", "--diff-filter=d", "-z"]
      : ["diff", "--name-only", "--diff-filter=d", "-z", `${base}...HEAD`],
  )
    .split("\0")
    .filter(Boolean);
  const policy = JSON.parse(git(["show", `${prefix}${POLICY_PATH}`]));
  const checked = changed.filter(
    (file) =>
      policy.extensions.includes(path.posix.extname(file)) &&
      !policy.ignore.some(({ glob }) => globRegex(glob).test(file)),
  );
  if (!checked.length) return 0;
  const sizes = git(
    ["cat-file", "--batch-check=%(objectsize)"],
    checked.map((file) => `${prefix}${file}\n`).join(""),
  )
    .trimEnd()
    .split("\n")
    .map(Number);
  const oversized = checked
    .map((file, index) => ({ file, tokens: Math.ceil(sizes[index] / policy.bytes_per_token) }))
    .filter(({ tokens }) => tokens > policy.limit_tokens);
  if (!oversized.length) return 0;
  process.stderr.write(
    [
      `Source files over the ${policy.limit_tokens}-token limit (tokens = bytes / ${policy.bytes_per_token}):`,
      ...oversized.map(({ file, tokens }) => `  ${file}: ${tokens} tokens`),
      "",
      "Split each file before committing:",
      ...SPLIT_INSTRUCTIONS.map((step, index) => `  ${index + 1}. ${step}`),
      "",
    ].join("\n"),
  );
  return 1;
}

process.exitCode = main(process.argv.slice(2));
