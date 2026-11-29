import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { runCli } from "../src/adapters/cli.js";

const cliEntryPath = fileURLToPath(
  new URL("../src/adapters/cli.js", import.meta.url),
);
const cliEntryWithoutExt = cliEntryPath.replace(/\.js$/, "");

function createMemoryIo() {
  const out: string[] = [];
  const err: string[] = [];
  return {
    io: {
      stdout: (line: string) => out.push(line),
      stderr: (line: string) => err.push(line),
    },
    out,
    err,
  };
}

describe("runCli", () => {
  it("writes normalized name to stdout and exits 0", () => {
    const { io, out, err } = createMemoryIo();
    const exitCode = runCli(["Blueprint_Core"], io);

    assert.equal(exitCode, 0);
    assert.deepEqual(out, ["blueprint-core"]);
    assert.deepEqual(err, []);
  });

  it("writes usage to stderr and exits 1 when argument is missing", () => {
    const { io, out, err } = createMemoryIo();
    const exitCode = runCli([], io);

    assert.equal(exitCode, 1);
    assert.deepEqual(out, []);
    assert.equal(err.length, 1);
    assert.match(err[0] ?? "", /Usage:/);
  });

  it("writes usage to stderr and exits 1 when extra positional arguments are passed", () => {
    const { io, out, err } = createMemoryIo();
    const exitCode = runCli(["Blueprint_Core", "Extra_Arg"], io);

    assert.equal(exitCode, 1);
    assert.deepEqual(out, []);
    assert.equal(err.length, 1);
    assert.match(err[0] ?? "", /Usage:/);
  });

  it("writes structured error to stderr and exits 1 on invalid name", () => {
    const { io, out, err } = createMemoryIo();
    const exitCode = runCli(["bad/name"], io);

    assert.equal(exitCode, 1);
    assert.deepEqual(out, []);
    assert.equal(err.length, 1);
    assert.match(err[0] ?? "", /^\[INVALID_FORMAT\]/);
  });
});

describe("cli subprocess entrypoint", () => {
  it("runs CLI directly when invoked with .js extension", () => {
    const result = spawnSync(
      process.execPath,
      [cliEntryPath, "My New Project"],
      { encoding: "utf8" },
    );

    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), "my-new-project");
    assert.equal(result.stderr, "");
  });

  it("runs CLI directly when invoked without .js extension", () => {
    const result = spawnSync(
      process.execPath,
      [cliEntryWithoutExt, "My New Project"],
      { encoding: "utf8" },
    );

    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), "my-new-project");
    assert.equal(result.stderr, "");
  });

  it("exits 1 with usage error when extra positional arguments are passed", () => {
    const result = spawnSync(
      process.execPath,
      [cliEntryPath, "first-name", "unexpected-extra"],
      { encoding: "utf8" },
    );

    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /Usage:/);
  });
});
