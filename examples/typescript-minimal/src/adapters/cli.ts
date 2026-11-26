import { fileURLToPath } from "node:url";
import { normalizeProjectName } from "../core/project-name.js";

export interface CliIo {
  readonly stdout: (line: string) => void;
  readonly stderr: (line: string) => void;
}

export function runCli(argv: readonly string[], io: CliIo): number {
  const rawName = argv[0];
  if (rawName === undefined) {
    io.stderr("Usage: normalize-name <project-name>");
    return 1;
  }

  const result = normalizeProjectName(rawName);
  if (!result.ok) {
    io.stderr(`[${result.error.code}] ${result.error.message}`);
    return 1;
  }

  io.stdout(result.value);
  return 0;
}

const isDirectRun =
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1];

if (isDirectRun) {
  process.exitCode = runCli(process.argv.slice(2), {
    stdout: (line) => console.log(line),
    stderr: (line) => console.error(line),
  });
}
