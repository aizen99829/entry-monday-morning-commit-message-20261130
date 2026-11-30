// Small in-repo check: run main.ts and assert exactly one non-empty
// line of output, finishing quickly with exit code 0 — and that the
// same line was written to entry.txt in the output directory.
import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const started = Date.now();

// A fresh empty directory stands in for the harness output dir.
const outputDir = await mkdtemp(join(tmpdir(), "mmm-verify-"));

try {
  const { stdout, stderr } = await run("node", ["main.ts"], {
    timeout: 10_000,
    cwd: new URL(".", import.meta.url).pathname,
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
  });
  const elapsed = Date.now() - started;
  const lines = stdout.replace(/\n$/, "").split("\n");
  if (stderr.trim() !== "") {
    throw new Error(`unexpected stderr: ${stderr.trim()}`);
  }
  if (lines.length !== 1) {
    throw new Error(`expected exactly 1 line, got ${lines.length}`);
  }
  if (lines[0].trim() === "") {
    throw new Error("output line is empty");
  }
  if (elapsed > 10_000) {
    throw new Error(`too slow: ${elapsed}ms`);
  }
  // The judges compare entry.txt, so it must exist and carry the
  // exact same single line as stdout.
  let entryText;
  try {
    entryText = await readFile(join(outputDir, "entry.txt"), "utf8");
  } catch {
    throw new Error(`entry.txt missing in output dir ${outputDir}`);
  }
  const entryLines = entryText.replace(/\n$/, "").split("\n");
  if (entryLines.length !== 1) {
    throw new Error(`entry.txt should hold 1 line, got ${entryLines.length}`);
  }
  if (entryLines[0] !== lines[0]) {
    throw new Error("entry.txt content differs from stdout");
  }
  console.log(`OK (${elapsed}ms): ${lines[0]}`);
} catch (err) {
  console.error(`VERIFY FAILED: ${err.message}`);
  process.exit(1);
} finally {
  await rm(outputDir, { recursive: true, force: true });
}
