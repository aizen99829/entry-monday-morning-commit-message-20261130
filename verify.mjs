// Small in-repo check: run main.ts and assert exactly one non-empty
// line of output, finishing quickly with exit code 0.
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const started = Date.now();

try {
  const { stdout, stderr } = await run("node", ["main.ts"], {
    timeout: 10_000,
    cwd: new URL(".", import.meta.url).pathname,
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
  console.log(`OK (${elapsed}ms): ${lines[0]}`);
} catch (err) {
  console.error(`VERIFY FAILED: ${err.message}`);
  process.exit(1);
}
